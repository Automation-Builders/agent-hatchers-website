function zp(s,i){for(var l=0;l<i.length;l++){const d=i[l];if(typeof d!="string"&&!Array.isArray(d)){for(const h in d)if(h!=="default"&&!(h in s)){const f=Object.getOwnPropertyDescriptor(d,h);f&&Object.defineProperty(s,h,f.get?f:{enumerable:!0,get:()=>d[h]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))d(h);new MutationObserver(h=>{for(const f of h)if(f.type==="childList")for(const w of f.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&d(w)}).observe(document,{childList:!0,subtree:!0});function l(h){const f={};return h.integrity&&(f.integrity=h.integrity),h.referrerPolicy&&(f.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?f.credentials="include":h.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function d(h){if(h.ep)return;h.ep=!0;const f=l(h);fetch(h.href,f)}})();function Wp(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var ki={exports:{}},Yr={},xi={exports:{}},J={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fc;function Dp(){if(Fc)return J;Fc=1;var s=Symbol.for("react.element"),i=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),w=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),C=Symbol.iterator;function O(y){return y===null||typeof y!="object"?null:(y=C&&y[C]||y["@@iterator"],typeof y=="function"?y:null)}var H={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$=Object.assign,B={};function M(y,_,Z){this.props=y,this.context=_,this.refs=B,this.updater=Z||H}M.prototype.isReactComponent={},M.prototype.setState=function(y,_){if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,y,_,"setState")},M.prototype.forceUpdate=function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};function te(){}te.prototype=M.prototype;function se(y,_,Z){this.props=y,this.context=_,this.refs=B,this.updater=Z||H}var X=se.prototype=new te;X.constructor=se,$(X,M.prototype),X.isPureReactComponent=!0;var ue=Array.isArray,Ae=Object.prototype.hasOwnProperty,He={current:null},$e={key:!0,ref:!0,__self:!0,__source:!0};function st(y,_,Z){var ee,re={},ae=null,ce=null;if(_!=null)for(ee in _.ref!==void 0&&(ce=_.ref),_.key!==void 0&&(ae=""+_.key),_)Ae.call(_,ee)&&!$e.hasOwnProperty(ee)&&(re[ee]=_[ee]);var ie=arguments.length-2;if(ie===1)re.children=Z;else if(1<ie){for(var me=Array(ie),et=0;et<ie;et++)me[et]=arguments[et+2];re.children=me}if(y&&y.defaultProps)for(ee in ie=y.defaultProps,ie)re[ee]===void 0&&(re[ee]=ie[ee]);return{$$typeof:s,type:y,key:ae,ref:ce,props:re,_owner:He.current}}function Ft(y,_){return{$$typeof:s,type:y.type,key:_,ref:y.ref,props:y.props,_owner:y._owner}}function Pt(y){return typeof y=="object"&&y!==null&&y.$$typeof===s}function fn(y){var _={"=":"=0",":":"=2"};return"$"+y.replace(/[=:]/g,function(Z){return _[Z]})}var St=/\/+/g;function Je(y,_){return typeof y=="object"&&y!==null&&y.key!=null?fn(""+y.key):_.toString(36)}function pt(y,_,Z,ee,re){var ae=typeof y;(ae==="undefined"||ae==="boolean")&&(y=null);var ce=!1;if(y===null)ce=!0;else switch(ae){case"string":case"number":ce=!0;break;case"object":switch(y.$$typeof){case s:case i:ce=!0}}if(ce)return ce=y,re=re(ce),y=ee===""?"."+Je(ce,0):ee,ue(re)?(Z="",y!=null&&(Z=y.replace(St,"$&/")+"/"),pt(re,_,Z,"",function(et){return et})):re!=null&&(Pt(re)&&(re=Ft(re,Z+(!re.key||ce&&ce.key===re.key?"":(""+re.key).replace(St,"$&/")+"/")+y)),_.push(re)),1;if(ce=0,ee=ee===""?".":ee+":",ue(y))for(var ie=0;ie<y.length;ie++){ae=y[ie];var me=ee+Je(ae,ie);ce+=pt(ae,_,Z,me,re)}else if(me=O(y),typeof me=="function")for(y=me.call(y),ie=0;!(ae=y.next()).done;)ae=ae.value,me=ee+Je(ae,ie++),ce+=pt(ae,_,Z,me,re);else if(ae==="object")throw _=String(y),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.");return ce}function jt(y,_,Z){if(y==null)return y;var ee=[],re=0;return pt(y,ee,"","",function(ae){return _.call(Z,ae,re++)}),ee}function Ye(y){if(y._status===-1){var _=y._result;_=_(),_.then(function(Z){(y._status===0||y._status===-1)&&(y._status=1,y._result=Z)},function(Z){(y._status===0||y._status===-1)&&(y._status=2,y._result=Z)}),y._status===-1&&(y._status=0,y._result=_)}if(y._status===1)return y._result.default;throw y._result}var we={current:null},R={transition:null},Q={ReactCurrentDispatcher:we,ReactCurrentBatchConfig:R,ReactCurrentOwner:He};function W(){throw Error("act(...) is not supported in production builds of React.")}return J.Children={map:jt,forEach:function(y,_,Z){jt(y,function(){_.apply(this,arguments)},Z)},count:function(y){var _=0;return jt(y,function(){_++}),_},toArray:function(y){return jt(y,function(_){return _})||[]},only:function(y){if(!Pt(y))throw Error("React.Children.only expected to receive a single React element child.");return y}},J.Component=M,J.Fragment=l,J.Profiler=h,J.PureComponent=se,J.StrictMode=d,J.Suspense=S,J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,J.act=W,J.cloneElement=function(y,_,Z){if(y==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+y+".");var ee=$({},y.props),re=y.key,ae=y.ref,ce=y._owner;if(_!=null){if(_.ref!==void 0&&(ae=_.ref,ce=He.current),_.key!==void 0&&(re=""+_.key),y.type&&y.type.defaultProps)var ie=y.type.defaultProps;for(me in _)Ae.call(_,me)&&!$e.hasOwnProperty(me)&&(ee[me]=_[me]===void 0&&ie!==void 0?ie[me]:_[me])}var me=arguments.length-2;if(me===1)ee.children=Z;else if(1<me){ie=Array(me);for(var et=0;et<me;et++)ie[et]=arguments[et+2];ee.children=ie}return{$$typeof:s,type:y.type,key:re,ref:ae,props:ee,_owner:ce}},J.createContext=function(y){return y={$$typeof:w,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},y.Provider={$$typeof:f,_context:y},y.Consumer=y},J.createElement=st,J.createFactory=function(y){var _=st.bind(null,y);return _.type=y,_},J.createRef=function(){return{current:null}},J.forwardRef=function(y){return{$$typeof:j,render:y}},J.isValidElement=Pt,J.lazy=function(y){return{$$typeof:A,_payload:{_status:-1,_result:y},_init:Ye}},J.memo=function(y,_){return{$$typeof:b,type:y,compare:_===void 0?null:_}},J.startTransition=function(y){var _=R.transition;R.transition={};try{y()}finally{R.transition=_}},J.unstable_act=W,J.useCallback=function(y,_){return we.current.useCallback(y,_)},J.useContext=function(y){return we.current.useContext(y)},J.useDebugValue=function(){},J.useDeferredValue=function(y){return we.current.useDeferredValue(y)},J.useEffect=function(y,_){return we.current.useEffect(y,_)},J.useId=function(){return we.current.useId()},J.useImperativeHandle=function(y,_,Z){return we.current.useImperativeHandle(y,_,Z)},J.useInsertionEffect=function(y,_){return we.current.useInsertionEffect(y,_)},J.useLayoutEffect=function(y,_){return we.current.useLayoutEffect(y,_)},J.useMemo=function(y,_){return we.current.useMemo(y,_)},J.useReducer=function(y,_,Z){return we.current.useReducer(y,_,Z)},J.useRef=function(y){return we.current.useRef(y)},J.useState=function(y){return we.current.useState(y)},J.useSyncExternalStore=function(y,_,Z){return we.current.useSyncExternalStore(y,_,Z)},J.useTransition=function(){return we.current.useTransition()},J.version="18.3.1",J}var Hc;function Pi(){return Hc||(Hc=1,xi.exports=Dp()),xi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uc;function Fp(){if(Uc)return Yr;Uc=1;var s=Pi(),i=Symbol.for("react.element"),l=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,h=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function w(j,S,b){var A,C={},O=null,H=null;b!==void 0&&(O=""+b),S.key!==void 0&&(O=""+S.key),S.ref!==void 0&&(H=S.ref);for(A in S)d.call(S,A)&&!f.hasOwnProperty(A)&&(C[A]=S[A]);if(j&&j.defaultProps)for(A in S=j.defaultProps,S)C[A]===void 0&&(C[A]=S[A]);return{$$typeof:i,type:j,key:O,ref:H,props:C,_owner:h.current}}return Yr.Fragment=l,Yr.jsx=w,Yr.jsxs=w,Yr}var Bc;function Hp(){return Bc||(Bc=1,ki.exports=Fp()),ki.exports}var u=Hp(),P=Pi();const Up=Wp(P),Bp=zp({__proto__:null,default:Up},[P]);var co={},Si={exports:{}},Xe={},ji={exports:{}},bi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $c;function $p(){return $c||($c=1,function(s){function i(R,Q){var W=R.length;R.push(Q);e:for(;0<W;){var y=W-1>>>1,_=R[y];if(0<h(_,Q))R[y]=Q,R[W]=_,W=y;else break e}}function l(R){return R.length===0?null:R[0]}function d(R){if(R.length===0)return null;var Q=R[0],W=R.pop();if(W!==Q){R[0]=W;e:for(var y=0,_=R.length,Z=_>>>1;y<Z;){var ee=2*(y+1)-1,re=R[ee],ae=ee+1,ce=R[ae];if(0>h(re,W))ae<_&&0>h(ce,re)?(R[y]=ce,R[ae]=W,y=ae):(R[y]=re,R[ee]=W,y=ee);else if(ae<_&&0>h(ce,W))R[y]=ce,R[ae]=W,y=ae;else break e}}return Q}function h(R,Q){var W=R.sortIndex-Q.sortIndex;return W!==0?W:R.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;s.unstable_now=function(){return f.now()}}else{var w=Date,j=w.now();s.unstable_now=function(){return w.now()-j}}var S=[],b=[],A=1,C=null,O=3,H=!1,$=!1,B=!1,M=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,se=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function X(R){for(var Q=l(b);Q!==null;){if(Q.callback===null)d(b);else if(Q.startTime<=R)d(b),Q.sortIndex=Q.expirationTime,i(S,Q);else break;Q=l(b)}}function ue(R){if(B=!1,X(R),!$)if(l(S)!==null)$=!0,Ye(Ae);else{var Q=l(b);Q!==null&&we(ue,Q.startTime-R)}}function Ae(R,Q){$=!1,B&&(B=!1,te(st),st=-1),H=!0;var W=O;try{for(X(Q),C=l(S);C!==null&&(!(C.expirationTime>Q)||R&&!fn());){var y=C.callback;if(typeof y=="function"){C.callback=null,O=C.priorityLevel;var _=y(C.expirationTime<=Q);Q=s.unstable_now(),typeof _=="function"?C.callback=_:C===l(S)&&d(S),X(Q)}else d(S);C=l(S)}if(C!==null)var Z=!0;else{var ee=l(b);ee!==null&&we(ue,ee.startTime-Q),Z=!1}return Z}finally{C=null,O=W,H=!1}}var He=!1,$e=null,st=-1,Ft=5,Pt=-1;function fn(){return!(s.unstable_now()-Pt<Ft)}function St(){if($e!==null){var R=s.unstable_now();Pt=R;var Q=!0;try{Q=$e(!0,R)}finally{Q?Je():(He=!1,$e=null)}}else He=!1}var Je;if(typeof se=="function")Je=function(){se(St)};else if(typeof MessageChannel<"u"){var pt=new MessageChannel,jt=pt.port2;pt.port1.onmessage=St,Je=function(){jt.postMessage(null)}}else Je=function(){M(St,0)};function Ye(R){$e=R,He||(He=!0,Je())}function we(R,Q){st=M(function(){R(s.unstable_now())},Q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(R){R.callback=null},s.unstable_continueExecution=function(){$||H||($=!0,Ye(Ae))},s.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ft=0<R?Math.floor(1e3/R):5},s.unstable_getCurrentPriorityLevel=function(){return O},s.unstable_getFirstCallbackNode=function(){return l(S)},s.unstable_next=function(R){switch(O){case 1:case 2:case 3:var Q=3;break;default:Q=O}var W=O;O=Q;try{return R()}finally{O=W}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(R,Q){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var W=O;O=R;try{return Q()}finally{O=W}},s.unstable_scheduleCallback=function(R,Q,W){var y=s.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?y+W:y):W=y,R){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=W+_,R={id:A++,callback:Q,priorityLevel:R,startTime:W,expirationTime:_,sortIndex:-1},W>y?(R.sortIndex=W,i(b,R),l(S)===null&&R===l(b)&&(B?(te(st),st=-1):B=!0,we(ue,W-y))):(R.sortIndex=_,i(S,R),$||H||($=!0,Ye(Ae))),R},s.unstable_shouldYield=fn,s.unstable_wrapCallback=function(R){var Q=O;return function(){var W=O;O=Q;try{return R.apply(this,arguments)}finally{O=W}}}}(bi)),bi}var Yc;function Yp(){return Yc||(Yc=1,ji.exports=$p()),ji.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vc;function Vp(){if(Vc)return Xe;Vc=1;var s=Pi(),i=Yp();function l(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,h={};function f(e,t){w(e,t),w(e+"Capture",t)}function w(e,t){for(h[e]=t,e=0;e<t.length;e++)d.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),S=Object.prototype.hasOwnProperty,b=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A={},C={};function O(e){return S.call(C,e)?!0:S.call(A,e)?!1:b.test(e)?C[e]=!0:(A[e]=!0,!1)}function H(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function $(e,t,n,r){if(t===null||typeof t>"u"||H(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function B(e,t,n,r,a,o,c){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=c}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){M[e]=new B(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];M[t]=new B(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){M[e]=new B(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){M[e]=new B(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){M[e]=new B(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){M[e]=new B(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){M[e]=new B(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){M[e]=new B(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){M[e]=new B(e,5,!1,e.toLowerCase(),null,!1,!1)});var te=/[\-:]([a-z])/g;function se(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(te,se);M[t]=new B(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(te,se);M[t]=new B(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(te,se);M[t]=new B(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){M[e]=new B(e,1,!1,e.toLowerCase(),null,!1,!1)}),M.xlinkHref=new B("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){M[e]=new B(e,1,!1,e.toLowerCase(),null,!0,!0)});function X(e,t,n,r){var a=M.hasOwnProperty(t)?M[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&($(t,n,a,r)&&(n=null),r||a===null?O(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ue=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ae=Symbol.for("react.element"),He=Symbol.for("react.portal"),$e=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),Ft=Symbol.for("react.profiler"),Pt=Symbol.for("react.provider"),fn=Symbol.for("react.context"),St=Symbol.for("react.forward_ref"),Je=Symbol.for("react.suspense"),pt=Symbol.for("react.suspense_list"),jt=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),we=Symbol.for("react.offscreen"),R=Symbol.iterator;function Q(e){return e===null||typeof e!="object"?null:(e=R&&e[R]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,y;function _(e){if(y===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);y=t&&t[1]||""}return`
`+y+e}var Z=!1;function ee(e,t){if(!e||Z)return"";Z=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(x){var r=x}Reflect.construct(e,[],t)}else{try{t.call()}catch(x){r=x}e.call(t.prototype)}else{try{throw Error()}catch(x){r=x}e()}}catch(x){if(x&&r&&typeof x.stack=="string"){for(var a=x.stack.split(`
`),o=r.stack.split(`
`),c=a.length-1,p=o.length-1;1<=c&&0<=p&&a[c]!==o[p];)p--;for(;1<=c&&0<=p;c--,p--)if(a[c]!==o[p]){if(c!==1||p!==1)do if(c--,p--,0>p||a[c]!==o[p]){var m=`
`+a[c].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=c&&0<=p);break}}}finally{Z=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?_(e):""}function re(e){switch(e.tag){case 5:return _(e.type);case 16:return _("Lazy");case 13:return _("Suspense");case 19:return _("SuspenseList");case 0:case 2:case 15:return e=ee(e.type,!1),e;case 11:return e=ee(e.type.render,!1),e;case 1:return e=ee(e.type,!0),e;default:return""}}function ae(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $e:return"Fragment";case He:return"Portal";case Ft:return"Profiler";case st:return"StrictMode";case Je:return"Suspense";case pt:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case fn:return(e.displayName||"Context")+".Consumer";case Pt:return(e._context.displayName||"Context")+".Provider";case St:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case jt:return t=e.displayName||null,t!==null?t:ae(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return ae(e(t))}catch{}}return null}function ce(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ae(t);case 8:return t===st?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ie(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function me(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function et(e){var t=me(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(c){r=""+c,o.call(this,c)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(c){r=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ea(e){e._valueTracker||(e._valueTracker=et(e))}function Vi(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=me(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ta(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _o(e,t){var n=t.checked;return W({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function qi(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ie(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ki(e,t){t=t.checked,t!=null&&X(e,"checked",t,!1)}function To(e,t){Ki(e,t);var n=ie(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ao(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ao(e,t.type,ie(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Qi(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ao(e,t,n){(t!=="number"||ta(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var sr=Array.isArray;function Pn(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ie(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function No(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(l(91));return W({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Gi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(l(92));if(sr(n)){if(1<n.length)throw Error(l(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ie(n)}}function Xi(e,t){var n=ie(t.value),r=ie(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Zi(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ji(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Po(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ji(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var na,el=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(na=na||document.createElement("div"),na.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=na.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ir(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var lr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Hd=["Webkit","ms","Moz","O"];Object.keys(lr).forEach(function(e){Hd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),lr[t]=lr[e]})});function tl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||lr.hasOwnProperty(e)&&lr[e]?(""+t).trim():t+"px"}function nl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=tl(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var Ud=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Io(e,t){if(t){if(Ud[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(l(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(l(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(l(61))}if(t.style!=null&&typeof t.style!="object")throw Error(l(62))}}function Oo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mo=null;function Ro(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Lo=null,In=null,On=null;function rl(e){if(e=Nr(e)){if(typeof Lo!="function")throw Error(l(280));var t=e.stateNode;t&&(t=Ca(t),Lo(e.stateNode,e.type,t))}}function al(e){In?On?On.push(e):On=[e]:In=e}function ol(){if(In){var e=In,t=On;if(On=In=null,rl(e),t)for(e=0;e<t.length;e++)rl(t[e])}}function sl(e,t){return e(t)}function il(){}var zo=!1;function ll(e,t,n){if(zo)return e(t,n);zo=!0;try{return sl(e,t,n)}finally{zo=!1,(In!==null||On!==null)&&(il(),ol())}}function ur(e,t){var n=e.stateNode;if(n===null)return null;var r=Ca(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(l(231,t,typeof n));return n}var Wo=!1;if(j)try{var cr={};Object.defineProperty(cr,"passive",{get:function(){Wo=!0}}),window.addEventListener("test",cr,cr),window.removeEventListener("test",cr,cr)}catch{Wo=!1}function Bd(e,t,n,r,a,o,c,p,m){var x=Array.prototype.slice.call(arguments,3);try{t.apply(n,x)}catch(T){this.onError(T)}}var dr=!1,ra=null,aa=!1,Do=null,$d={onError:function(e){dr=!0,ra=e}};function Yd(e,t,n,r,a,o,c,p,m){dr=!1,ra=null,Bd.apply($d,arguments)}function Vd(e,t,n,r,a,o,c,p,m){if(Yd.apply(this,arguments),dr){if(dr){var x=ra;dr=!1,ra=null}else throw Error(l(198));aa||(aa=!0,Do=x)}}function mn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ul(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function cl(e){if(mn(e)!==e)throw Error(l(188))}function qd(e){var t=e.alternate;if(!t){if(t=mn(e),t===null)throw Error(l(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return cl(a),e;if(o===r)return cl(a),t;o=o.sibling}throw Error(l(188))}if(n.return!==r.return)n=a,r=o;else{for(var c=!1,p=a.child;p;){if(p===n){c=!0,n=a,r=o;break}if(p===r){c=!0,r=a,n=o;break}p=p.sibling}if(!c){for(p=o.child;p;){if(p===n){c=!0,n=o,r=a;break}if(p===r){c=!0,r=o,n=a;break}p=p.sibling}if(!c)throw Error(l(189))}}if(n.alternate!==r)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?e:t}function dl(e){return e=qd(e),e!==null?hl(e):null}function hl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=hl(e);if(t!==null)return t;e=e.sibling}return null}var pl=i.unstable_scheduleCallback,fl=i.unstable_cancelCallback,Kd=i.unstable_shouldYield,Qd=i.unstable_requestPaint,xe=i.unstable_now,Gd=i.unstable_getCurrentPriorityLevel,Fo=i.unstable_ImmediatePriority,ml=i.unstable_UserBlockingPriority,oa=i.unstable_NormalPriority,Xd=i.unstable_LowPriority,gl=i.unstable_IdlePriority,sa=null,bt=null;function Zd(e){if(bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(sa,e,void 0,(e.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:th,Jd=Math.log,eh=Math.LN2;function th(e){return e>>>=0,e===0?32:31-(Jd(e)/eh|0)|0}var ia=64,la=4194304;function hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ua(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,o=e.pingedLanes,c=n&268435455;if(c!==0){var p=c&~a;p!==0?r=hr(p):(o&=c,o!==0&&(r=hr(o)))}else c=n&~a,c!==0?r=hr(c):o!==0&&(r=hr(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&a)===0&&(a=r&-r,o=t&-t,a>=o||a===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ft(t),a=1<<n,r|=e[n],t&=~a;return r}function nh(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rh(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes;0<o;){var c=31-ft(o),p=1<<c,m=a[c];m===-1?((p&n)===0||(p&r)!==0)&&(a[c]=nh(p,t)):m<=t&&(e.expiredLanes|=p),o&=~p}}function Ho(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function yl(){var e=ia;return ia<<=1,(ia&4194240)===0&&(ia=64),e}function Uo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ft(t),e[t]=n}function ah(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-ft(n),o=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~o}}function Bo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ft(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var le=0;function vl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var wl,$o,kl,xl,Sl,Yo=!1,ca=[],Ht=null,Ut=null,Bt=null,fr=new Map,mr=new Map,$t=[],oh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function jl(e,t){switch(e){case"focusin":case"focusout":Ht=null;break;case"dragenter":case"dragleave":Ut=null;break;case"mouseover":case"mouseout":Bt=null;break;case"pointerover":case"pointerout":fr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mr.delete(t.pointerId)}}function gr(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=Nr(t),t!==null&&$o(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function sh(e,t,n,r,a){switch(t){case"focusin":return Ht=gr(Ht,e,t,n,r,a),!0;case"dragenter":return Ut=gr(Ut,e,t,n,r,a),!0;case"mouseover":return Bt=gr(Bt,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return fr.set(o,gr(fr.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,mr.set(o,gr(mr.get(o)||null,e,t,n,r,a)),!0}return!1}function bl(e){var t=gn(e.target);if(t!==null){var n=mn(t);if(n!==null){if(t=n.tag,t===13){if(t=ul(n),t!==null){e.blockedOn=t,Sl(e.priority,function(){kl(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function da(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=qo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Mo=r,n.target.dispatchEvent(r),Mo=null}else return t=Nr(n),t!==null&&$o(t),e.blockedOn=n,!1;t.shift()}return!0}function Cl(e,t,n){da(e)&&n.delete(t)}function ih(){Yo=!1,Ht!==null&&da(Ht)&&(Ht=null),Ut!==null&&da(Ut)&&(Ut=null),Bt!==null&&da(Bt)&&(Bt=null),fr.forEach(Cl),mr.forEach(Cl)}function yr(e,t){e.blockedOn===t&&(e.blockedOn=null,Yo||(Yo=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,ih)))}function vr(e){function t(a){return yr(a,e)}if(0<ca.length){yr(ca[0],e);for(var n=1;n<ca.length;n++){var r=ca[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ht!==null&&yr(Ht,e),Ut!==null&&yr(Ut,e),Bt!==null&&yr(Bt,e),fr.forEach(t),mr.forEach(t),n=0;n<$t.length;n++)r=$t[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<$t.length&&(n=$t[0],n.blockedOn===null);)bl(n),n.blockedOn===null&&$t.shift()}var Mn=ue.ReactCurrentBatchConfig,ha=!0;function lh(e,t,n,r){var a=le,o=Mn.transition;Mn.transition=null;try{le=1,Vo(e,t,n,r)}finally{le=a,Mn.transition=o}}function uh(e,t,n,r){var a=le,o=Mn.transition;Mn.transition=null;try{le=4,Vo(e,t,n,r)}finally{le=a,Mn.transition=o}}function Vo(e,t,n,r){if(ha){var a=qo(e,t,n,r);if(a===null)cs(e,t,r,pa,n),jl(e,r);else if(sh(a,e,t,n,r))r.stopPropagation();else if(jl(e,r),t&4&&-1<oh.indexOf(e)){for(;a!==null;){var o=Nr(a);if(o!==null&&wl(o),o=qo(e,t,n,r),o===null&&cs(e,t,r,pa,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else cs(e,t,r,null,n)}}var pa=null;function qo(e,t,n,r){if(pa=null,e=Ro(r),e=gn(e),e!==null)if(t=mn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ul(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return pa=e,null}function El(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Gd()){case Fo:return 1;case ml:return 4;case oa:case Xd:return 16;case gl:return 536870912;default:return 16}default:return 16}}var Yt=null,Ko=null,fa=null;function _l(){if(fa)return fa;var e,t=Ko,n=t.length,r,a="value"in Yt?Yt.value:Yt.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var c=n-e;for(r=1;r<=c&&t[n-r]===a[o-r];r++);return fa=a.slice(e,1<r?1-r:void 0)}function ma(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ga(){return!0}function Tl(){return!1}function tt(e){function t(n,r,a,o,c){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=c,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(n=e[p],this[p]=n?n(o):o[p]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ga:Tl,this.isPropagationStopped=Tl,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ga)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ga)},persist:function(){},isPersistent:ga}),t}var Rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qo=tt(Rn),wr=W({},Rn,{view:0,detail:0}),ch=tt(wr),Go,Xo,kr,ya=W({},wr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(Go=e.screenX-kr.screenX,Xo=e.screenY-kr.screenY):Xo=Go=0,kr=e),Go)},movementY:function(e){return"movementY"in e?e.movementY:Xo}}),Al=tt(ya),dh=W({},ya,{dataTransfer:0}),hh=tt(dh),ph=W({},wr,{relatedTarget:0}),Zo=tt(ph),fh=W({},Rn,{animationName:0,elapsedTime:0,pseudoElement:0}),mh=tt(fh),gh=W({},Rn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yh=tt(gh),vh=W({},Rn,{data:0}),Nl=tt(vh),wh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=xh[e])?!!t[e]:!1}function Jo(){return Sh}var jh=W({},wr,{key:function(e){if(e.key){var t=wh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ma(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?kh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jo,charCode:function(e){return e.type==="keypress"?ma(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ma(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),bh=tt(jh),Ch=W({},ya,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pl=tt(Ch),Eh=W({},wr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jo}),_h=tt(Eh),Th=W({},Rn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ah=tt(Th),Nh=W({},ya,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ph=tt(Nh),Ih=[9,13,27,32],es=j&&"CompositionEvent"in window,xr=null;j&&"documentMode"in document&&(xr=document.documentMode);var Oh=j&&"TextEvent"in window&&!xr,Il=j&&(!es||xr&&8<xr&&11>=xr),Ol=" ",Ml=!1;function Rl(e,t){switch(e){case"keyup":return Ih.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ll(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ln=!1;function Mh(e,t){switch(e){case"compositionend":return Ll(t);case"keypress":return t.which!==32?null:(Ml=!0,Ol);case"textInput":return e=t.data,e===Ol&&Ml?null:e;default:return null}}function Rh(e,t){if(Ln)return e==="compositionend"||!es&&Rl(e,t)?(e=_l(),fa=Ko=Yt=null,Ln=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Il&&t.locale!=="ko"?null:t.data;default:return null}}var Lh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Lh[e.type]:t==="textarea"}function Wl(e,t,n,r){al(r),t=Sa(t,"onChange"),0<t.length&&(n=new Qo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Sr=null,jr=null;function zh(e){nu(e,0)}function va(e){var t=Hn(e);if(Vi(t))return e}function Wh(e,t){if(e==="change")return t}var Dl=!1;if(j){var ts;if(j){var ns="oninput"in document;if(!ns){var Fl=document.createElement("div");Fl.setAttribute("oninput","return;"),ns=typeof Fl.oninput=="function"}ts=ns}else ts=!1;Dl=ts&&(!document.documentMode||9<document.documentMode)}function Hl(){Sr&&(Sr.detachEvent("onpropertychange",Ul),jr=Sr=null)}function Ul(e){if(e.propertyName==="value"&&va(jr)){var t=[];Wl(t,jr,e,Ro(e)),ll(zh,t)}}function Dh(e,t,n){e==="focusin"?(Hl(),Sr=t,jr=n,Sr.attachEvent("onpropertychange",Ul)):e==="focusout"&&Hl()}function Fh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return va(jr)}function Hh(e,t){if(e==="click")return va(t)}function Uh(e,t){if(e==="input"||e==="change")return va(t)}function Bh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mt=typeof Object.is=="function"?Object.is:Bh;function br(e,t){if(mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!S.call(t,a)||!mt(e[a],t[a]))return!1}return!0}function Bl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $l(e,t){var n=Bl(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Bl(n)}}function Yl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Yl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Vl(){for(var e=window,t=ta();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ta(e.document)}return t}function rs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function $h(e){var t=Vl(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Yl(n.ownerDocument.documentElement,n)){if(r!==null&&rs(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,o=Math.min(r.start,a);r=r.end===void 0?o:Math.min(r.end,a),!e.extend&&o>r&&(a=r,r=o,o=a),a=$l(n,o);var c=$l(n,r);a&&c&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==c.node||e.focusOffset!==c.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(c.node,c.offset)):(t.setEnd(c.node,c.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Yh=j&&"documentMode"in document&&11>=document.documentMode,zn=null,as=null,Cr=null,os=!1;function ql(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;os||zn==null||zn!==ta(r)||(r=zn,"selectionStart"in r&&rs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Cr&&br(Cr,r)||(Cr=r,r=Sa(as,"onSelect"),0<r.length&&(t=new Qo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=zn)))}function wa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Wn={animationend:wa("Animation","AnimationEnd"),animationiteration:wa("Animation","AnimationIteration"),animationstart:wa("Animation","AnimationStart"),transitionend:wa("Transition","TransitionEnd")},ss={},Kl={};j&&(Kl=document.createElement("div").style,"AnimationEvent"in window||(delete Wn.animationend.animation,delete Wn.animationiteration.animation,delete Wn.animationstart.animation),"TransitionEvent"in window||delete Wn.transitionend.transition);function ka(e){if(ss[e])return ss[e];if(!Wn[e])return e;var t=Wn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Kl)return ss[e]=t[n];return e}var Ql=ka("animationend"),Gl=ka("animationiteration"),Xl=ka("animationstart"),Zl=ka("transitionend"),Jl=new Map,eu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vt(e,t){Jl.set(e,t),f(t,[e])}for(var is=0;is<eu.length;is++){var ls=eu[is],Vh=ls.toLowerCase(),qh=ls[0].toUpperCase()+ls.slice(1);Vt(Vh,"on"+qh)}Vt(Ql,"onAnimationEnd"),Vt(Gl,"onAnimationIteration"),Vt(Xl,"onAnimationStart"),Vt("dblclick","onDoubleClick"),Vt("focusin","onFocus"),Vt("focusout","onBlur"),Vt(Zl,"onTransitionEnd"),w("onMouseEnter",["mouseout","mouseover"]),w("onMouseLeave",["mouseout","mouseover"]),w("onPointerEnter",["pointerout","pointerover"]),w("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kh=new Set("cancel close invalid load scroll toggle".split(" ").concat(Er));function tu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Vd(r,t,void 0,e),e.currentTarget=null}function nu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var c=r.length-1;0<=c;c--){var p=r[c],m=p.instance,x=p.currentTarget;if(p=p.listener,m!==o&&a.isPropagationStopped())break e;tu(a,p,x),o=m}else for(c=0;c<r.length;c++){if(p=r[c],m=p.instance,x=p.currentTarget,p=p.listener,m!==o&&a.isPropagationStopped())break e;tu(a,p,x),o=m}}}if(aa)throw e=Do,aa=!1,Do=null,e}function he(e,t){var n=t[gs];n===void 0&&(n=t[gs]=new Set);var r=e+"__bubble";n.has(r)||(ru(t,e,2,!1),n.add(r))}function us(e,t,n){var r=0;t&&(r|=4),ru(n,e,r,t)}var xa="_reactListening"+Math.random().toString(36).slice(2);function _r(e){if(!e[xa]){e[xa]=!0,d.forEach(function(n){n!=="selectionchange"&&(Kh.has(n)||us(n,!1,e),us(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xa]||(t[xa]=!0,us("selectionchange",!1,t))}}function ru(e,t,n,r){switch(El(t)){case 1:var a=lh;break;case 4:a=uh;break;default:a=Vo}n=a.bind(null,t,n,e),a=void 0,!Wo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function cs(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var c=r.tag;if(c===3||c===4){var p=r.stateNode.containerInfo;if(p===a||p.nodeType===8&&p.parentNode===a)break;if(c===4)for(c=r.return;c!==null;){var m=c.tag;if((m===3||m===4)&&(m=c.stateNode.containerInfo,m===a||m.nodeType===8&&m.parentNode===a))return;c=c.return}for(;p!==null;){if(c=gn(p),c===null)return;if(m=c.tag,m===5||m===6){r=o=c;continue e}p=p.parentNode}}r=r.return}ll(function(){var x=o,T=Ro(n),N=[];e:{var E=Jl.get(e);if(E!==void 0){var L=Qo,D=e;switch(e){case"keypress":if(ma(n)===0)break e;case"keydown":case"keyup":L=bh;break;case"focusin":D="focus",L=Zo;break;case"focusout":D="blur",L=Zo;break;case"beforeblur":case"afterblur":L=Zo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":L=Al;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":L=hh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":L=_h;break;case Ql:case Gl:case Xl:L=mh;break;case Zl:L=Ah;break;case"scroll":L=ch;break;case"wheel":L=Ph;break;case"copy":case"cut":case"paste":L=yh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":L=Pl}var F=(t&4)!==0,Se=!F&&e==="scroll",v=F?E!==null?E+"Capture":null:E;F=[];for(var g=x,k;g!==null;){k=g;var I=k.stateNode;if(k.tag===5&&I!==null&&(k=I,v!==null&&(I=ur(g,v),I!=null&&F.push(Tr(g,I,k)))),Se)break;g=g.return}0<F.length&&(E=new L(E,D,null,n,T),N.push({event:E,listeners:F}))}}if((t&7)===0){e:{if(E=e==="mouseover"||e==="pointerover",L=e==="mouseout"||e==="pointerout",E&&n!==Mo&&(D=n.relatedTarget||n.fromElement)&&(gn(D)||D[It]))break e;if((L||E)&&(E=T.window===T?T:(E=T.ownerDocument)?E.defaultView||E.parentWindow:window,L?(D=n.relatedTarget||n.toElement,L=x,D=D?gn(D):null,D!==null&&(Se=mn(D),D!==Se||D.tag!==5&&D.tag!==6)&&(D=null)):(L=null,D=x),L!==D)){if(F=Al,I="onMouseLeave",v="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(F=Pl,I="onPointerLeave",v="onPointerEnter",g="pointer"),Se=L==null?E:Hn(L),k=D==null?E:Hn(D),E=new F(I,g+"leave",L,n,T),E.target=Se,E.relatedTarget=k,I=null,gn(T)===x&&(F=new F(v,g+"enter",D,n,T),F.target=k,F.relatedTarget=Se,I=F),Se=I,L&&D)t:{for(F=L,v=D,g=0,k=F;k;k=Dn(k))g++;for(k=0,I=v;I;I=Dn(I))k++;for(;0<g-k;)F=Dn(F),g--;for(;0<k-g;)v=Dn(v),k--;for(;g--;){if(F===v||v!==null&&F===v.alternate)break t;F=Dn(F),v=Dn(v)}F=null}else F=null;L!==null&&au(N,E,L,F,!1),D!==null&&Se!==null&&au(N,Se,D,F,!0)}}e:{if(E=x?Hn(x):window,L=E.nodeName&&E.nodeName.toLowerCase(),L==="select"||L==="input"&&E.type==="file")var U=Wh;else if(zl(E))if(Dl)U=Uh;else{U=Fh;var V=Dh}else(L=E.nodeName)&&L.toLowerCase()==="input"&&(E.type==="checkbox"||E.type==="radio")&&(U=Hh);if(U&&(U=U(e,x))){Wl(N,U,n,T);break e}V&&V(e,E,x),e==="focusout"&&(V=E._wrapperState)&&V.controlled&&E.type==="number"&&Ao(E,"number",E.value)}switch(V=x?Hn(x):window,e){case"focusin":(zl(V)||V.contentEditable==="true")&&(zn=V,as=x,Cr=null);break;case"focusout":Cr=as=zn=null;break;case"mousedown":os=!0;break;case"contextmenu":case"mouseup":case"dragend":os=!1,ql(N,n,T);break;case"selectionchange":if(Yh)break;case"keydown":case"keyup":ql(N,n,T)}var q;if(es)e:{switch(e){case"compositionstart":var G="onCompositionStart";break e;case"compositionend":G="onCompositionEnd";break e;case"compositionupdate":G="onCompositionUpdate";break e}G=void 0}else Ln?Rl(e,n)&&(G="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(G="onCompositionStart");G&&(Il&&n.locale!=="ko"&&(Ln||G!=="onCompositionStart"?G==="onCompositionEnd"&&Ln&&(q=_l()):(Yt=T,Ko="value"in Yt?Yt.value:Yt.textContent,Ln=!0)),V=Sa(x,G),0<V.length&&(G=new Nl(G,e,null,n,T),N.push({event:G,listeners:V}),q?G.data=q:(q=Ll(n),q!==null&&(G.data=q)))),(q=Oh?Mh(e,n):Rh(e,n))&&(x=Sa(x,"onBeforeInput"),0<x.length&&(T=new Nl("onBeforeInput","beforeinput",null,n,T),N.push({event:T,listeners:x}),T.data=q))}nu(N,t)})}function Tr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Sa(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;a.tag===5&&o!==null&&(a=o,o=ur(e,n),o!=null&&r.unshift(Tr(e,o,a)),o=ur(e,t),o!=null&&r.push(Tr(e,o,a))),e=e.return}return r}function Dn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function au(e,t,n,r,a){for(var o=t._reactName,c=[];n!==null&&n!==r;){var p=n,m=p.alternate,x=p.stateNode;if(m!==null&&m===r)break;p.tag===5&&x!==null&&(p=x,a?(m=ur(n,o),m!=null&&c.unshift(Tr(n,m,p))):a||(m=ur(n,o),m!=null&&c.push(Tr(n,m,p)))),n=n.return}c.length!==0&&e.push({event:t,listeners:c})}var Qh=/\r\n?/g,Gh=/\u0000|\uFFFD/g;function ou(e){return(typeof e=="string"?e:""+e).replace(Qh,`
`).replace(Gh,"")}function ja(e,t,n){if(t=ou(t),ou(e)!==t&&n)throw Error(l(425))}function ba(){}var ds=null,hs=null;function ps(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var fs=typeof setTimeout=="function"?setTimeout:void 0,Xh=typeof clearTimeout=="function"?clearTimeout:void 0,su=typeof Promise=="function"?Promise:void 0,Zh=typeof queueMicrotask=="function"?queueMicrotask:typeof su<"u"?function(e){return su.resolve(null).then(e).catch(Jh)}:fs;function Jh(e){setTimeout(function(){throw e})}function ms(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),vr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);vr(t)}function qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function iu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Fn=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Fn,Ar="__reactProps$"+Fn,It="__reactContainer$"+Fn,gs="__reactEvents$"+Fn,ep="__reactListeners$"+Fn,tp="__reactHandles$"+Fn;function gn(e){var t=e[Ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[It]||n[Ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=iu(e);e!==null;){if(n=e[Ct])return n;e=iu(e)}return t}e=n,n=e.parentNode}return null}function Nr(e){return e=e[Ct]||e[It],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Hn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(l(33))}function Ca(e){return e[Ar]||null}var ys=[],Un=-1;function Kt(e){return{current:e}}function pe(e){0>Un||(e.current=ys[Un],ys[Un]=null,Un--)}function de(e,t){Un++,ys[Un]=e.current,e.current=t}var Qt={},ze=Kt(Qt),Ve=Kt(!1),yn=Qt;function Bn(e,t){var n=e.type.contextTypes;if(!n)return Qt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},o;for(o in n)a[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function qe(e){return e=e.childContextTypes,e!=null}function Ea(){pe(Ve),pe(ze)}function lu(e,t,n){if(ze.current!==Qt)throw Error(l(168));de(ze,t),de(Ve,n)}function uu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(l(108,ce(e)||"Unknown",a));return W({},n,r)}function _a(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qt,yn=ze.current,de(ze,e),de(Ve,Ve.current),!0}function cu(e,t,n){var r=e.stateNode;if(!r)throw Error(l(169));n?(e=uu(e,t,yn),r.__reactInternalMemoizedMergedChildContext=e,pe(Ve),pe(ze),de(ze,e)):pe(Ve),de(Ve,n)}var Ot=null,Ta=!1,vs=!1;function du(e){Ot===null?Ot=[e]:Ot.push(e)}function np(e){Ta=!0,du(e)}function Gt(){if(!vs&&Ot!==null){vs=!0;var e=0,t=le;try{var n=Ot;for(le=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ot=null,Ta=!1}catch(a){throw Ot!==null&&(Ot=Ot.slice(e+1)),pl(Fo,Gt),a}finally{le=t,vs=!1}}return null}var $n=[],Yn=0,Aa=null,Na=0,it=[],lt=0,vn=null,Mt=1,Rt="";function wn(e,t){$n[Yn++]=Na,$n[Yn++]=Aa,Aa=e,Na=t}function hu(e,t,n){it[lt++]=Mt,it[lt++]=Rt,it[lt++]=vn,vn=e;var r=Mt;e=Rt;var a=32-ft(r)-1;r&=~(1<<a),n+=1;var o=32-ft(t)+a;if(30<o){var c=a-a%5;o=(r&(1<<c)-1).toString(32),r>>=c,a-=c,Mt=1<<32-ft(t)+a|n<<a|r,Rt=o+e}else Mt=1<<o|n<<a|r,Rt=e}function ws(e){e.return!==null&&(wn(e,1),hu(e,1,0))}function ks(e){for(;e===Aa;)Aa=$n[--Yn],$n[Yn]=null,Na=$n[--Yn],$n[Yn]=null;for(;e===vn;)vn=it[--lt],it[lt]=null,Rt=it[--lt],it[lt]=null,Mt=it[--lt],it[lt]=null}var nt=null,rt=null,ge=!1,gt=null;function pu(e,t){var n=ht(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function fu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,nt=e,rt=qt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,nt=e,rt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=vn!==null?{id:Mt,overflow:Rt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ht(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,nt=e,rt=null,!0):!1;default:return!1}}function xs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ss(e){if(ge){var t=rt;if(t){var n=t;if(!fu(e,t)){if(xs(e))throw Error(l(418));t=qt(n.nextSibling);var r=nt;t&&fu(e,t)?pu(r,n):(e.flags=e.flags&-4097|2,ge=!1,nt=e)}}else{if(xs(e))throw Error(l(418));e.flags=e.flags&-4097|2,ge=!1,nt=e}}}function mu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;nt=e}function Pa(e){if(e!==nt)return!1;if(!ge)return mu(e),ge=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ps(e.type,e.memoizedProps)),t&&(t=rt)){if(xs(e))throw gu(),Error(l(418));for(;t;)pu(e,t),t=qt(t.nextSibling)}if(mu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){rt=qt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}rt=null}}else rt=nt?qt(e.stateNode.nextSibling):null;return!0}function gu(){for(var e=rt;e;)e=qt(e.nextSibling)}function Vn(){rt=nt=null,ge=!1}function js(e){gt===null?gt=[e]:gt.push(e)}var rp=ue.ReactCurrentBatchConfig;function Pr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(l(309));var r=n.stateNode}if(!r)throw Error(l(147,e));var a=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(c){var p=a.refs;c===null?delete p[o]:p[o]=c},t._stringRef=o,t)}if(typeof e!="string")throw Error(l(284));if(!n._owner)throw Error(l(290,e))}return e}function Ia(e,t){throw e=Object.prototype.toString.call(t),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function yu(e){var t=e._init;return t(e._payload)}function vu(e){function t(v,g){if(e){var k=v.deletions;k===null?(v.deletions=[g],v.flags|=16):k.push(g)}}function n(v,g){if(!e)return null;for(;g!==null;)t(v,g),g=g.sibling;return null}function r(v,g){for(v=new Map;g!==null;)g.key!==null?v.set(g.key,g):v.set(g.index,g),g=g.sibling;return v}function a(v,g){return v=an(v,g),v.index=0,v.sibling=null,v}function o(v,g,k){return v.index=k,e?(k=v.alternate,k!==null?(k=k.index,k<g?(v.flags|=2,g):k):(v.flags|=2,g)):(v.flags|=1048576,g)}function c(v){return e&&v.alternate===null&&(v.flags|=2),v}function p(v,g,k,I){return g===null||g.tag!==6?(g=fi(k,v.mode,I),g.return=v,g):(g=a(g,k),g.return=v,g)}function m(v,g,k,I){var U=k.type;return U===$e?T(v,g,k.props.children,I,k.key):g!==null&&(g.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&yu(U)===g.type)?(I=a(g,k.props),I.ref=Pr(v,g,k),I.return=v,I):(I=no(k.type,k.key,k.props,null,v.mode,I),I.ref=Pr(v,g,k),I.return=v,I)}function x(v,g,k,I){return g===null||g.tag!==4||g.stateNode.containerInfo!==k.containerInfo||g.stateNode.implementation!==k.implementation?(g=mi(k,v.mode,I),g.return=v,g):(g=a(g,k.children||[]),g.return=v,g)}function T(v,g,k,I,U){return g===null||g.tag!==7?(g=_n(k,v.mode,I,U),g.return=v,g):(g=a(g,k),g.return=v,g)}function N(v,g,k){if(typeof g=="string"&&g!==""||typeof g=="number")return g=fi(""+g,v.mode,k),g.return=v,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ae:return k=no(g.type,g.key,g.props,null,v.mode,k),k.ref=Pr(v,null,g),k.return=v,k;case He:return g=mi(g,v.mode,k),g.return=v,g;case Ye:var I=g._init;return N(v,I(g._payload),k)}if(sr(g)||Q(g))return g=_n(g,v.mode,k,null),g.return=v,g;Ia(v,g)}return null}function E(v,g,k,I){var U=g!==null?g.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return U!==null?null:p(v,g,""+k,I);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Ae:return k.key===U?m(v,g,k,I):null;case He:return k.key===U?x(v,g,k,I):null;case Ye:return U=k._init,E(v,g,U(k._payload),I)}if(sr(k)||Q(k))return U!==null?null:T(v,g,k,I,null);Ia(v,k)}return null}function L(v,g,k,I,U){if(typeof I=="string"&&I!==""||typeof I=="number")return v=v.get(k)||null,p(g,v,""+I,U);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case Ae:return v=v.get(I.key===null?k:I.key)||null,m(g,v,I,U);case He:return v=v.get(I.key===null?k:I.key)||null,x(g,v,I,U);case Ye:var V=I._init;return L(v,g,k,V(I._payload),U)}if(sr(I)||Q(I))return v=v.get(k)||null,T(g,v,I,U,null);Ia(g,I)}return null}function D(v,g,k,I){for(var U=null,V=null,q=g,G=g=0,Ie=null;q!==null&&G<k.length;G++){q.index>G?(Ie=q,q=null):Ie=q.sibling;var oe=E(v,q,k[G],I);if(oe===null){q===null&&(q=Ie);break}e&&q&&oe.alternate===null&&t(v,q),g=o(oe,g,G),V===null?U=oe:V.sibling=oe,V=oe,q=Ie}if(G===k.length)return n(v,q),ge&&wn(v,G),U;if(q===null){for(;G<k.length;G++)q=N(v,k[G],I),q!==null&&(g=o(q,g,G),V===null?U=q:V.sibling=q,V=q);return ge&&wn(v,G),U}for(q=r(v,q);G<k.length;G++)Ie=L(q,v,G,k[G],I),Ie!==null&&(e&&Ie.alternate!==null&&q.delete(Ie.key===null?G:Ie.key),g=o(Ie,g,G),V===null?U=Ie:V.sibling=Ie,V=Ie);return e&&q.forEach(function(on){return t(v,on)}),ge&&wn(v,G),U}function F(v,g,k,I){var U=Q(k);if(typeof U!="function")throw Error(l(150));if(k=U.call(k),k==null)throw Error(l(151));for(var V=U=null,q=g,G=g=0,Ie=null,oe=k.next();q!==null&&!oe.done;G++,oe=k.next()){q.index>G?(Ie=q,q=null):Ie=q.sibling;var on=E(v,q,oe.value,I);if(on===null){q===null&&(q=Ie);break}e&&q&&on.alternate===null&&t(v,q),g=o(on,g,G),V===null?U=on:V.sibling=on,V=on,q=Ie}if(oe.done)return n(v,q),ge&&wn(v,G),U;if(q===null){for(;!oe.done;G++,oe=k.next())oe=N(v,oe.value,I),oe!==null&&(g=o(oe,g,G),V===null?U=oe:V.sibling=oe,V=oe);return ge&&wn(v,G),U}for(q=r(v,q);!oe.done;G++,oe=k.next())oe=L(q,v,G,oe.value,I),oe!==null&&(e&&oe.alternate!==null&&q.delete(oe.key===null?G:oe.key),g=o(oe,g,G),V===null?U=oe:V.sibling=oe,V=oe);return e&&q.forEach(function(Lp){return t(v,Lp)}),ge&&wn(v,G),U}function Se(v,g,k,I){if(typeof k=="object"&&k!==null&&k.type===$e&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case Ae:e:{for(var U=k.key,V=g;V!==null;){if(V.key===U){if(U=k.type,U===$e){if(V.tag===7){n(v,V.sibling),g=a(V,k.props.children),g.return=v,v=g;break e}}else if(V.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Ye&&yu(U)===V.type){n(v,V.sibling),g=a(V,k.props),g.ref=Pr(v,V,k),g.return=v,v=g;break e}n(v,V);break}else t(v,V);V=V.sibling}k.type===$e?(g=_n(k.props.children,v.mode,I,k.key),g.return=v,v=g):(I=no(k.type,k.key,k.props,null,v.mode,I),I.ref=Pr(v,g,k),I.return=v,v=I)}return c(v);case He:e:{for(V=k.key;g!==null;){if(g.key===V)if(g.tag===4&&g.stateNode.containerInfo===k.containerInfo&&g.stateNode.implementation===k.implementation){n(v,g.sibling),g=a(g,k.children||[]),g.return=v,v=g;break e}else{n(v,g);break}else t(v,g);g=g.sibling}g=mi(k,v.mode,I),g.return=v,v=g}return c(v);case Ye:return V=k._init,Se(v,g,V(k._payload),I)}if(sr(k))return D(v,g,k,I);if(Q(k))return F(v,g,k,I);Ia(v,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,g!==null&&g.tag===6?(n(v,g.sibling),g=a(g,k),g.return=v,v=g):(n(v,g),g=fi(k,v.mode,I),g.return=v,v=g),c(v)):n(v,g)}return Se}var qn=vu(!0),wu=vu(!1),Oa=Kt(null),Ma=null,Kn=null,bs=null;function Cs(){bs=Kn=Ma=null}function Es(e){var t=Oa.current;pe(Oa),e._currentValue=t}function _s(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Qn(e,t){Ma=e,bs=Kn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ke=!0),e.firstContext=null)}function ut(e){var t=e._currentValue;if(bs!==e)if(e={context:e,memoizedValue:t,next:null},Kn===null){if(Ma===null)throw Error(l(308));Kn=e,Ma.dependencies={lanes:0,firstContext:e}}else Kn=Kn.next=e;return t}var kn=null;function Ts(e){kn===null?kn=[e]:kn.push(e)}function ku(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,Ts(t)):(n.next=a.next,a.next=n),t.interleaved=n,Lt(e,r)}function Lt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Xt=!1;function As(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function zt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Zt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ne&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,Lt(e,n)}return a=r.interleaved,a===null?(t.next=t,Ts(r)):(t.next=a.next,a.next=t),r.interleaved=t,Lt(e,n)}function Ra(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Bo(e,n)}}function Su(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var c={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?a=o=c:o=o.next=c,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function La(e,t,n,r){var a=e.updateQueue;Xt=!1;var o=a.firstBaseUpdate,c=a.lastBaseUpdate,p=a.shared.pending;if(p!==null){a.shared.pending=null;var m=p,x=m.next;m.next=null,c===null?o=x:c.next=x,c=m;var T=e.alternate;T!==null&&(T=T.updateQueue,p=T.lastBaseUpdate,p!==c&&(p===null?T.firstBaseUpdate=x:p.next=x,T.lastBaseUpdate=m))}if(o!==null){var N=a.baseState;c=0,T=x=m=null,p=o;do{var E=p.lane,L=p.eventTime;if((r&E)===E){T!==null&&(T=T.next={eventTime:L,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var D=e,F=p;switch(E=t,L=n,F.tag){case 1:if(D=F.payload,typeof D=="function"){N=D.call(L,N,E);break e}N=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=F.payload,E=typeof D=="function"?D.call(L,N,E):D,E==null)break e;N=W({},N,E);break e;case 2:Xt=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,E=a.effects,E===null?a.effects=[p]:E.push(p))}else L={eventTime:L,lane:E,tag:p.tag,payload:p.payload,callback:p.callback,next:null},T===null?(x=T=L,m=N):T=T.next=L,c|=E;if(p=p.next,p===null){if(p=a.shared.pending,p===null)break;E=p,p=E.next,E.next=null,a.lastBaseUpdate=E,a.shared.pending=null}}while(!0);if(T===null&&(m=N),a.baseState=m,a.firstBaseUpdate=x,a.lastBaseUpdate=T,t=a.shared.interleaved,t!==null){a=t;do c|=a.lane,a=a.next;while(a!==t)}else o===null&&(a.shared.lanes=0);jn|=c,e.lanes=c,e.memoizedState=N}}function ju(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(l(191,a));a.call(r)}}}var Ir={},Et=Kt(Ir),Or=Kt(Ir),Mr=Kt(Ir);function xn(e){if(e===Ir)throw Error(l(174));return e}function Ns(e,t){switch(de(Mr,t),de(Or,e),de(Et,Ir),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Po(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Po(t,e)}pe(Et),de(Et,t)}function Gn(){pe(Et),pe(Or),pe(Mr)}function bu(e){xn(Mr.current);var t=xn(Et.current),n=Po(t,e.type);t!==n&&(de(Or,e),de(Et,n))}function Ps(e){Or.current===e&&(pe(Et),pe(Or))}var ye=Kt(0);function za(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Is=[];function Os(){for(var e=0;e<Is.length;e++)Is[e]._workInProgressVersionPrimary=null;Is.length=0}var Wa=ue.ReactCurrentDispatcher,Ms=ue.ReactCurrentBatchConfig,Sn=0,ve=null,_e=null,Ne=null,Da=!1,Rr=!1,Lr=0,ap=0;function We(){throw Error(l(321))}function Rs(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!mt(e[n],t[n]))return!1;return!0}function Ls(e,t,n,r,a,o){if(Sn=o,ve=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Wa.current=e===null||e.memoizedState===null?lp:up,e=n(r,a),Rr){o=0;do{if(Rr=!1,Lr=0,25<=o)throw Error(l(301));o+=1,Ne=_e=null,t.updateQueue=null,Wa.current=cp,e=n(r,a)}while(Rr)}if(Wa.current=Ua,t=_e!==null&&_e.next!==null,Sn=0,Ne=_e=ve=null,Da=!1,t)throw Error(l(300));return e}function zs(){var e=Lr!==0;return Lr=0,e}function _t(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ne===null?ve.memoizedState=Ne=e:Ne=Ne.next=e,Ne}function ct(){if(_e===null){var e=ve.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=Ne===null?ve.memoizedState:Ne.next;if(t!==null)Ne=t,_e=e;else{if(e===null)throw Error(l(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},Ne===null?ve.memoizedState=Ne=e:Ne=Ne.next=e}return Ne}function zr(e,t){return typeof t=="function"?t(e):t}function Ws(e){var t=ct(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var r=_e,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var c=a.next;a.next=o.next,o.next=c}r.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,r=r.baseState;var p=c=null,m=null,x=o;do{var T=x.lane;if((Sn&T)===T)m!==null&&(m=m.next={lane:0,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),r=x.hasEagerState?x.eagerState:e(r,x.action);else{var N={lane:T,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null};m===null?(p=m=N,c=r):m=m.next=N,ve.lanes|=T,jn|=T}x=x.next}while(x!==null&&x!==o);m===null?c=r:m.next=p,mt(r,t.memoizedState)||(Ke=!0),t.memoizedState=r,t.baseState=c,t.baseQueue=m,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do o=a.lane,ve.lanes|=o,jn|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ds(e){var t=ct(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var c=a=a.next;do o=e(o,c.action),c=c.next;while(c!==a);mt(o,t.memoizedState)||(Ke=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Cu(){}function Eu(e,t){var n=ve,r=ct(),a=t(),o=!mt(r.memoizedState,a);if(o&&(r.memoizedState=a,Ke=!0),r=r.queue,Fs(Au.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Ne!==null&&Ne.memoizedState.tag&1){if(n.flags|=2048,Wr(9,Tu.bind(null,n,r,a,t),void 0,null),Pe===null)throw Error(l(349));(Sn&30)!==0||_u(n,t,a)}return a}function _u(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ve.updateQueue,t===null?(t={lastEffect:null,stores:null},ve.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Tu(e,t,n,r){t.value=n,t.getSnapshot=r,Nu(t)&&Pu(e)}function Au(e,t,n){return n(function(){Nu(t)&&Pu(e)})}function Nu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!mt(e,n)}catch{return!0}}function Pu(e){var t=Lt(e,1);t!==null&&kt(t,e,1,-1)}function Iu(e){var t=_t();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zr,lastRenderedState:e},t.queue=e,e=e.dispatch=ip.bind(null,ve,e),[t.memoizedState,e]}function Wr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ve.updateQueue,t===null?(t={lastEffect:null,stores:null},ve.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ou(){return ct().memoizedState}function Fa(e,t,n,r){var a=_t();ve.flags|=e,a.memoizedState=Wr(1|t,n,void 0,r===void 0?null:r)}function Ha(e,t,n,r){var a=ct();r=r===void 0?null:r;var o=void 0;if(_e!==null){var c=_e.memoizedState;if(o=c.destroy,r!==null&&Rs(r,c.deps)){a.memoizedState=Wr(t,n,o,r);return}}ve.flags|=e,a.memoizedState=Wr(1|t,n,o,r)}function Mu(e,t){return Fa(8390656,8,e,t)}function Fs(e,t){return Ha(2048,8,e,t)}function Ru(e,t){return Ha(4,2,e,t)}function Lu(e,t){return Ha(4,4,e,t)}function zu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Wu(e,t,n){return n=n!=null?n.concat([e]):null,Ha(4,4,zu.bind(null,t,e),n)}function Hs(){}function Du(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Rs(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Fu(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Rs(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Hu(e,t,n){return(Sn&21)===0?(e.baseState&&(e.baseState=!1,Ke=!0),e.memoizedState=n):(mt(n,t)||(n=yl(),ve.lanes|=n,jn|=n,e.baseState=!0),t)}function op(e,t){var n=le;le=n!==0&&4>n?n:4,e(!0);var r=Ms.transition;Ms.transition={};try{e(!1),t()}finally{le=n,Ms.transition=r}}function Uu(){return ct().memoizedState}function sp(e,t,n){var r=nn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Bu(e))$u(t,n);else if(n=ku(e,t,n,r),n!==null){var a=Be();kt(n,e,r,a),Yu(n,t,r)}}function ip(e,t,n){var r=nn(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Bu(e))$u(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var c=t.lastRenderedState,p=o(c,n);if(a.hasEagerState=!0,a.eagerState=p,mt(p,c)){var m=t.interleaved;m===null?(a.next=a,Ts(t)):(a.next=m.next,m.next=a),t.interleaved=a;return}}catch{}finally{}n=ku(e,t,a,r),n!==null&&(a=Be(),kt(n,e,r,a),Yu(n,t,r))}}function Bu(e){var t=e.alternate;return e===ve||t!==null&&t===ve}function $u(e,t){Rr=Da=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Yu(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Bo(e,n)}}var Ua={readContext:ut,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useInsertionEffect:We,useLayoutEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useMutableSource:We,useSyncExternalStore:We,useId:We,unstable_isNewReconciler:!1},lp={readContext:ut,useCallback:function(e,t){return _t().memoizedState=[e,t===void 0?null:t],e},useContext:ut,useEffect:Mu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Fa(4194308,4,zu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Fa(4194308,4,e,t)},useInsertionEffect:function(e,t){return Fa(4,2,e,t)},useMemo:function(e,t){var n=_t();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=_t();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=sp.bind(null,ve,e),[r.memoizedState,e]},useRef:function(e){var t=_t();return e={current:e},t.memoizedState=e},useState:Iu,useDebugValue:Hs,useDeferredValue:function(e){return _t().memoizedState=e},useTransition:function(){var e=Iu(!1),t=e[0];return e=op.bind(null,e[1]),_t().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ve,a=_t();if(ge){if(n===void 0)throw Error(l(407));n=n()}else{if(n=t(),Pe===null)throw Error(l(349));(Sn&30)!==0||_u(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Mu(Au.bind(null,r,o,e),[e]),r.flags|=2048,Wr(9,Tu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=_t(),t=Pe.identifierPrefix;if(ge){var n=Rt,r=Mt;n=(r&~(1<<32-ft(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Lr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=ap++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},up={readContext:ut,useCallback:Du,useContext:ut,useEffect:Fs,useImperativeHandle:Wu,useInsertionEffect:Ru,useLayoutEffect:Lu,useMemo:Fu,useReducer:Ws,useRef:Ou,useState:function(){return Ws(zr)},useDebugValue:Hs,useDeferredValue:function(e){var t=ct();return Hu(t,_e.memoizedState,e)},useTransition:function(){var e=Ws(zr)[0],t=ct().memoizedState;return[e,t]},useMutableSource:Cu,useSyncExternalStore:Eu,useId:Uu,unstable_isNewReconciler:!1},cp={readContext:ut,useCallback:Du,useContext:ut,useEffect:Fs,useImperativeHandle:Wu,useInsertionEffect:Ru,useLayoutEffect:Lu,useMemo:Fu,useReducer:Ds,useRef:Ou,useState:function(){return Ds(zr)},useDebugValue:Hs,useDeferredValue:function(e){var t=ct();return _e===null?t.memoizedState=e:Hu(t,_e.memoizedState,e)},useTransition:function(){var e=Ds(zr)[0],t=ct().memoizedState;return[e,t]},useMutableSource:Cu,useSyncExternalStore:Eu,useId:Uu,unstable_isNewReconciler:!1};function yt(e,t){if(e&&e.defaultProps){t=W({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Us(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:W({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ba={isMounted:function(e){return(e=e._reactInternals)?mn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Be(),a=nn(e),o=zt(r,a);o.payload=t,n!=null&&(o.callback=n),t=Zt(e,o,a),t!==null&&(kt(t,e,a,r),Ra(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Be(),a=nn(e),o=zt(r,a);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Zt(e,o,a),t!==null&&(kt(t,e,a,r),Ra(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Be(),r=nn(e),a=zt(n,r);a.tag=2,t!=null&&(a.callback=t),t=Zt(e,a,r),t!==null&&(kt(t,e,r,n),Ra(t,e,r))}};function Vu(e,t,n,r,a,o,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,c):t.prototype&&t.prototype.isPureReactComponent?!br(n,r)||!br(a,o):!0}function qu(e,t,n){var r=!1,a=Qt,o=t.contextType;return typeof o=="object"&&o!==null?o=ut(o):(a=qe(t)?yn:ze.current,r=t.contextTypes,o=(r=r!=null)?Bn(e,a):Qt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ba,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=o),t}function Ku(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ba.enqueueReplaceState(t,t.state,null)}function Bs(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},As(e);var o=t.contextType;typeof o=="object"&&o!==null?a.context=ut(o):(o=qe(t)?yn:ze.current,a.context=Bn(e,o)),a.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Us(e,t,o,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Ba.enqueueReplaceState(a,a.state,null),La(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Xn(e,t){try{var n="",r=t;do n+=re(r),r=r.return;while(r);var a=n}catch(o){a=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:a,digest:null}}function $s(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ys(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var dp=typeof WeakMap=="function"?WeakMap:Map;function Qu(e,t,n){n=zt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ga||(Ga=!0,si=r),Ys(e,t)},n}function Gu(e,t,n){n=zt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){Ys(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Ys(e,t),typeof r!="function"&&(en===null?en=new Set([this]):en.add(this));var c=t.stack;this.componentDidCatch(t.value,{componentStack:c!==null?c:""})}),n}function Xu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new dp;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=Cp.bind(null,e,t,n),t.then(e,e))}function Zu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ju(e,t,n,r,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=zt(-1,1),t.tag=2,Zt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var hp=ue.ReactCurrentOwner,Ke=!1;function Ue(e,t,n,r){t.child=e===null?wu(t,null,n,r):qn(t,e.child,n,r)}function ec(e,t,n,r,a){n=n.render;var o=t.ref;return Qn(t,a),r=Ls(e,t,n,r,o,a),n=zs(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Wt(e,t,a)):(ge&&n&&ws(t),t.flags|=1,Ue(e,t,r,a),t.child)}function tc(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!pi(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,nc(e,t,o,r,a)):(e=no(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&a)===0){var c=o.memoizedProps;if(n=n.compare,n=n!==null?n:br,n(c,r)&&e.ref===t.ref)return Wt(e,t,a)}return t.flags|=1,e=an(o,r),e.ref=t.ref,e.return=t,t.child=e}function nc(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(br(o,r)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=r=o,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,Wt(e,t,a)}return Vs(e,t,n,r,a)}function rc(e,t,n){var r=t.pendingProps,a=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(Jn,at),at|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(Jn,at),at|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,de(Jn,at),at|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,de(Jn,at),at|=r;return Ue(e,t,a,n),t.child}function ac(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Vs(e,t,n,r,a){var o=qe(n)?yn:ze.current;return o=Bn(t,o),Qn(t,a),n=Ls(e,t,n,r,o,a),r=zs(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Wt(e,t,a)):(ge&&r&&ws(t),t.flags|=1,Ue(e,t,n,a),t.child)}function oc(e,t,n,r,a){if(qe(n)){var o=!0;_a(t)}else o=!1;if(Qn(t,a),t.stateNode===null)Ya(e,t),qu(t,n,r),Bs(t,n,r,a),r=!0;else if(e===null){var c=t.stateNode,p=t.memoizedProps;c.props=p;var m=c.context,x=n.contextType;typeof x=="object"&&x!==null?x=ut(x):(x=qe(n)?yn:ze.current,x=Bn(t,x));var T=n.getDerivedStateFromProps,N=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function";N||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==r||m!==x)&&Ku(t,c,r,x),Xt=!1;var E=t.memoizedState;c.state=E,La(t,r,c,a),m=t.memoizedState,p!==r||E!==m||Ve.current||Xt?(typeof T=="function"&&(Us(t,n,T,r),m=t.memoizedState),(p=Xt||Vu(t,n,p,r,E,m,x))?(N||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(t.flags|=4194308)):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=m),c.props=r,c.state=m,c.context=x,r=p):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{c=t.stateNode,xu(e,t),p=t.memoizedProps,x=t.type===t.elementType?p:yt(t.type,p),c.props=x,N=t.pendingProps,E=c.context,m=n.contextType,typeof m=="object"&&m!==null?m=ut(m):(m=qe(n)?yn:ze.current,m=Bn(t,m));var L=n.getDerivedStateFromProps;(T=typeof L=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==N||E!==m)&&Ku(t,c,r,m),Xt=!1,E=t.memoizedState,c.state=E,La(t,r,c,a);var D=t.memoizedState;p!==N||E!==D||Ve.current||Xt?(typeof L=="function"&&(Us(t,n,L,r),D=t.memoizedState),(x=Xt||Vu(t,n,x,r,E,D,m)||!1)?(T||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,D,m),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,D,m)),typeof c.componentDidUpdate=="function"&&(t.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=D),c.props=r,c.state=D,c.context=m,r=x):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),r=!1)}return qs(e,t,n,r,o,a)}function qs(e,t,n,r,a,o){ac(e,t);var c=(t.flags&128)!==0;if(!r&&!c)return a&&cu(t,n,!1),Wt(e,t,o);r=t.stateNode,hp.current=t;var p=c&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&c?(t.child=qn(t,e.child,null,o),t.child=qn(t,null,p,o)):Ue(e,t,p,o),t.memoizedState=r.state,a&&cu(t,n,!0),t.child}function sc(e){var t=e.stateNode;t.pendingContext?lu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&lu(e,t.context,!1),Ns(e,t.containerInfo)}function ic(e,t,n,r,a){return Vn(),js(a),t.flags|=256,Ue(e,t,n,r),t.child}var Ks={dehydrated:null,treeContext:null,retryLane:0};function Qs(e){return{baseLanes:e,cachePool:null,transitions:null}}function lc(e,t,n){var r=t.pendingProps,a=ye.current,o=!1,c=(t.flags&128)!==0,p;if((p=c)||(p=e!==null&&e.memoizedState===null?!1:(a&2)!==0),p?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),de(ye,a&1),e===null)return Ss(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(c=r.children,e=r.fallback,o?(r=t.mode,o=t.child,c={mode:"hidden",children:c},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=c):o=ro(c,r,0,null),e=_n(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Qs(n),t.memoizedState=Ks,e):Gs(t,c));if(a=e.memoizedState,a!==null&&(p=a.dehydrated,p!==null))return pp(e,t,c,r,p,a,n);if(o){o=r.fallback,c=t.mode,a=e.child,p=a.sibling;var m={mode:"hidden",children:r.children};return(c&1)===0&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=m,t.deletions=null):(r=an(a,m),r.subtreeFlags=a.subtreeFlags&14680064),p!==null?o=an(p,o):(o=_n(o,c,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,c=e.child.memoizedState,c=c===null?Qs(n):{baseLanes:c.baseLanes|n,cachePool:null,transitions:c.transitions},o.memoizedState=c,o.childLanes=e.childLanes&~n,t.memoizedState=Ks,r}return o=e.child,e=o.sibling,r=an(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Gs(e,t){return t=ro({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function $a(e,t,n,r){return r!==null&&js(r),qn(t,e.child,null,n),e=Gs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pp(e,t,n,r,a,o,c){if(n)return t.flags&256?(t.flags&=-257,r=$s(Error(l(422))),$a(e,t,c,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,a=t.mode,r=ro({mode:"visible",children:r.children},a,0,null),o=_n(o,a,c,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&qn(t,e.child,null,c),t.child.memoizedState=Qs(c),t.memoizedState=Ks,o);if((t.mode&1)===0)return $a(e,t,c,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var p=r.dgst;return r=p,o=Error(l(419)),r=$s(o,r,void 0),$a(e,t,c,r)}if(p=(c&e.childLanes)!==0,Ke||p){if(r=Pe,r!==null){switch(c&-c){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(r.suspendedLanes|c))!==0?0:a,a!==0&&a!==o.retryLane&&(o.retryLane=a,Lt(e,a),kt(r,e,a,-1))}return hi(),r=$s(Error(l(421))),$a(e,t,c,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Ep.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,rt=qt(a.nextSibling),nt=t,ge=!0,gt=null,e!==null&&(it[lt++]=Mt,it[lt++]=Rt,it[lt++]=vn,Mt=e.id,Rt=e.overflow,vn=t),t=Gs(t,r.children),t.flags|=4096,t)}function uc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),_s(e.return,t,n)}function Xs(e,t,n,r,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=a)}function cc(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;if(Ue(e,t,r.children,n),r=ye.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&uc(e,n,t);else if(e.tag===19)uc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(ye,r),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&za(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Xs(t,!1,a,n,o);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&za(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Xs(t,!0,n,null,o);break;case"together":Xs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ya(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Wt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),jn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(l(153));if(t.child!==null){for(e=t.child,n=an(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=an(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fp(e,t,n){switch(t.tag){case 3:sc(t),Vn();break;case 5:bu(t);break;case 1:qe(t.type)&&_a(t);break;case 4:Ns(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;de(Oa,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(de(ye,ye.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?lc(e,t,n):(de(ye,ye.current&1),e=Wt(e,t,n),e!==null?e.sibling:null);de(ye,ye.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return cc(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),de(ye,ye.current),r)break;return null;case 22:case 23:return t.lanes=0,rc(e,t,n)}return Wt(e,t,n)}var dc,Zs,hc,pc;dc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Zs=function(){},hc=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,xn(Et.current);var o=null;switch(n){case"input":a=_o(e,a),r=_o(e,r),o=[];break;case"select":a=W({},a,{value:void 0}),r=W({},r,{value:void 0}),o=[];break;case"textarea":a=No(e,a),r=No(e,r),o=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ba)}Io(n,r);var c;n=null;for(x in a)if(!r.hasOwnProperty(x)&&a.hasOwnProperty(x)&&a[x]!=null)if(x==="style"){var p=a[x];for(c in p)p.hasOwnProperty(c)&&(n||(n={}),n[c]="")}else x!=="dangerouslySetInnerHTML"&&x!=="children"&&x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(h.hasOwnProperty(x)?o||(o=[]):(o=o||[]).push(x,null));for(x in r){var m=r[x];if(p=a!=null?a[x]:void 0,r.hasOwnProperty(x)&&m!==p&&(m!=null||p!=null))if(x==="style")if(p){for(c in p)!p.hasOwnProperty(c)||m&&m.hasOwnProperty(c)||(n||(n={}),n[c]="");for(c in m)m.hasOwnProperty(c)&&p[c]!==m[c]&&(n||(n={}),n[c]=m[c])}else n||(o||(o=[]),o.push(x,n)),n=m;else x==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,p=p?p.__html:void 0,m!=null&&p!==m&&(o=o||[]).push(x,m)):x==="children"?typeof m!="string"&&typeof m!="number"||(o=o||[]).push(x,""+m):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&(h.hasOwnProperty(x)?(m!=null&&x==="onScroll"&&he("scroll",e),o||p===m||(o=[])):(o=o||[]).push(x,m))}n&&(o=o||[]).push("style",n);var x=o;(t.updateQueue=x)&&(t.flags|=4)}},pc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Dr(e,t){if(!ge)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function mp(e,t,n){var r=t.pendingProps;switch(ks(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return qe(t.type)&&Ea(),De(t),null;case 3:return r=t.stateNode,Gn(),pe(Ve),pe(ze),Os(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Pa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,gt!==null&&(ui(gt),gt=null))),Zs(e,t),De(t),null;case 5:Ps(t);var a=xn(Mr.current);if(n=t.type,e!==null&&t.stateNode!=null)hc(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(l(166));return De(t),null}if(e=xn(Et.current),Pa(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Ct]=t,r[Ar]=o,e=(t.mode&1)!==0,n){case"dialog":he("cancel",r),he("close",r);break;case"iframe":case"object":case"embed":he("load",r);break;case"video":case"audio":for(a=0;a<Er.length;a++)he(Er[a],r);break;case"source":he("error",r);break;case"img":case"image":case"link":he("error",r),he("load",r);break;case"details":he("toggle",r);break;case"input":qi(r,o),he("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},he("invalid",r);break;case"textarea":Gi(r,o),he("invalid",r)}Io(n,o),a=null;for(var c in o)if(o.hasOwnProperty(c)){var p=o[c];c==="children"?typeof p=="string"?r.textContent!==p&&(o.suppressHydrationWarning!==!0&&ja(r.textContent,p,e),a=["children",p]):typeof p=="number"&&r.textContent!==""+p&&(o.suppressHydrationWarning!==!0&&ja(r.textContent,p,e),a=["children",""+p]):h.hasOwnProperty(c)&&p!=null&&c==="onScroll"&&he("scroll",r)}switch(n){case"input":ea(r),Qi(r,o,!0);break;case"textarea":ea(r),Zi(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=ba)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{c=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ji(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=c.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=c.createElement(n,{is:r.is}):(e=c.createElement(n),n==="select"&&(c=e,r.multiple?c.multiple=!0:r.size&&(c.size=r.size))):e=c.createElementNS(e,n),e[Ct]=t,e[Ar]=r,dc(e,t,!1,!1),t.stateNode=e;e:{switch(c=Oo(n,r),n){case"dialog":he("cancel",e),he("close",e),a=r;break;case"iframe":case"object":case"embed":he("load",e),a=r;break;case"video":case"audio":for(a=0;a<Er.length;a++)he(Er[a],e);a=r;break;case"source":he("error",e),a=r;break;case"img":case"image":case"link":he("error",e),he("load",e),a=r;break;case"details":he("toggle",e),a=r;break;case"input":qi(e,r),a=_o(e,r),he("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=W({},r,{value:void 0}),he("invalid",e);break;case"textarea":Gi(e,r),a=No(e,r),he("invalid",e);break;default:a=r}Io(n,a),p=a;for(o in p)if(p.hasOwnProperty(o)){var m=p[o];o==="style"?nl(e,m):o==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&el(e,m)):o==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&ir(e,m):typeof m=="number"&&ir(e,""+m):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(h.hasOwnProperty(o)?m!=null&&o==="onScroll"&&he("scroll",e):m!=null&&X(e,o,m,c))}switch(n){case"input":ea(e),Qi(e,r,!1);break;case"textarea":ea(e),Zi(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ie(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Pn(e,!!r.multiple,o,!1):r.defaultValue!=null&&Pn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=ba)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return De(t),null;case 6:if(e&&t.stateNode!=null)pc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(l(166));if(n=xn(Mr.current),xn(Et.current),Pa(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ct]=t,(o=r.nodeValue!==n)&&(e=nt,e!==null))switch(e.tag){case 3:ja(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ja(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ct]=t,t.stateNode=r}return De(t),null;case 13:if(pe(ye),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ge&&rt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)gu(),Vn(),t.flags|=98560,o=!1;else if(o=Pa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(l(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(l(317));o[Ct]=t}else Vn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),o=!1}else gt!==null&&(ui(gt),gt=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ye.current&1)!==0?Te===0&&(Te=3):hi())),t.updateQueue!==null&&(t.flags|=4),De(t),null);case 4:return Gn(),Zs(e,t),e===null&&_r(t.stateNode.containerInfo),De(t),null;case 10:return Es(t.type._context),De(t),null;case 17:return qe(t.type)&&Ea(),De(t),null;case 19:if(pe(ye),o=t.memoizedState,o===null)return De(t),null;if(r=(t.flags&128)!==0,c=o.rendering,c===null)if(r)Dr(o,!1);else{if(Te!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(c=za(e),c!==null){for(t.flags|=128,Dr(o,!1),r=c.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,c=o.alternate,c===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=c.childLanes,o.lanes=c.lanes,o.child=c.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=c.memoizedProps,o.memoizedState=c.memoizedState,o.updateQueue=c.updateQueue,o.type=c.type,e=c.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(ye,ye.current&1|2),t.child}e=e.sibling}o.tail!==null&&xe()>er&&(t.flags|=128,r=!0,Dr(o,!1),t.lanes=4194304)}else{if(!r)if(e=za(c),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Dr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!c.alternate&&!ge)return De(t),null}else 2*xe()-o.renderingStartTime>er&&n!==1073741824&&(t.flags|=128,r=!0,Dr(o,!1),t.lanes=4194304);o.isBackwards?(c.sibling=t.child,t.child=c):(n=o.last,n!==null?n.sibling=c:t.child=c,o.last=c)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=xe(),t.sibling=null,n=ye.current,de(ye,r?n&1|2:n&1),t):(De(t),null);case 22:case 23:return di(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(at&1073741824)!==0&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),null;case 24:return null;case 25:return null}throw Error(l(156,t.tag))}function gp(e,t){switch(ks(t),t.tag){case 1:return qe(t.type)&&Ea(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gn(),pe(Ve),pe(ze),Os(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ps(t),null;case 13:if(pe(ye),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(l(340));Vn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pe(ye),null;case 4:return Gn(),null;case 10:return Es(t.type._context),null;case 22:case 23:return di(),null;case 24:return null;default:return null}}var Va=!1,Fe=!1,yp=typeof WeakSet=="function"?WeakSet:Set,z=null;function Zn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ke(e,t,r)}else n.current=null}function Js(e,t,n){try{n()}catch(r){ke(e,t,r)}}var fc=!1;function vp(e,t){if(ds=ha,e=Vl(),rs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var c=0,p=-1,m=-1,x=0,T=0,N=e,E=null;t:for(;;){for(var L;N!==n||a!==0&&N.nodeType!==3||(p=c+a),N!==o||r!==0&&N.nodeType!==3||(m=c+r),N.nodeType===3&&(c+=N.nodeValue.length),(L=N.firstChild)!==null;)E=N,N=L;for(;;){if(N===e)break t;if(E===n&&++x===a&&(p=c),E===o&&++T===r&&(m=c),(L=N.nextSibling)!==null)break;N=E,E=N.parentNode}N=L}n=p===-1||m===-1?null:{start:p,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(hs={focusedElem:e,selectionRange:n},ha=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var D=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(D!==null){var F=D.memoizedProps,Se=D.memoizedState,v=t.stateNode,g=v.getSnapshotBeforeUpdate(t.elementType===t.type?F:yt(t.type,F),Se);v.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var k=t.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(l(163))}}catch(I){ke(t,t.return,I)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return D=fc,fc=!1,D}function Fr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var o=a.destroy;a.destroy=void 0,o!==void 0&&Js(t,n,o)}a=a.next}while(a!==r)}}function qa(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ei(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function mc(e){var t=e.alternate;t!==null&&(e.alternate=null,mc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ct],delete t[Ar],delete t[gs],delete t[ep],delete t[tp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function gc(e){return e.tag===5||e.tag===3||e.tag===4}function yc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||gc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ti(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ba));else if(r!==4&&(e=e.child,e!==null))for(ti(e,t,n),e=e.sibling;e!==null;)ti(e,t,n),e=e.sibling}function ni(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ni(e,t,n),e=e.sibling;e!==null;)ni(e,t,n),e=e.sibling}var Oe=null,vt=!1;function Jt(e,t,n){for(n=n.child;n!==null;)vc(e,t,n),n=n.sibling}function vc(e,t,n){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(sa,n)}catch{}switch(n.tag){case 5:Fe||Zn(n,t);case 6:var r=Oe,a=vt;Oe=null,Jt(e,t,n),Oe=r,vt=a,Oe!==null&&(vt?(e=Oe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Oe.removeChild(n.stateNode));break;case 18:Oe!==null&&(vt?(e=Oe,n=n.stateNode,e.nodeType===8?ms(e.parentNode,n):e.nodeType===1&&ms(e,n),vr(e)):ms(Oe,n.stateNode));break;case 4:r=Oe,a=vt,Oe=n.stateNode.containerInfo,vt=!0,Jt(e,t,n),Oe=r,vt=a;break;case 0:case 11:case 14:case 15:if(!Fe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var o=a,c=o.destroy;o=o.tag,c!==void 0&&((o&2)!==0||(o&4)!==0)&&Js(n,t,c),a=a.next}while(a!==r)}Jt(e,t,n);break;case 1:if(!Fe&&(Zn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(p){ke(n,t,p)}Jt(e,t,n);break;case 21:Jt(e,t,n);break;case 22:n.mode&1?(Fe=(r=Fe)||n.memoizedState!==null,Jt(e,t,n),Fe=r):Jt(e,t,n);break;default:Jt(e,t,n)}}function wc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new yp),t.forEach(function(r){var a=_p.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function wt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var o=e,c=t,p=c;e:for(;p!==null;){switch(p.tag){case 5:Oe=p.stateNode,vt=!1;break e;case 3:Oe=p.stateNode.containerInfo,vt=!0;break e;case 4:Oe=p.stateNode.containerInfo,vt=!0;break e}p=p.return}if(Oe===null)throw Error(l(160));vc(o,c,a),Oe=null,vt=!1;var m=a.alternate;m!==null&&(m.return=null),a.return=null}catch(x){ke(a,t,x)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)kc(t,e),t=t.sibling}function kc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),Tt(e),r&4){try{Fr(3,e,e.return),qa(3,e)}catch(F){ke(e,e.return,F)}try{Fr(5,e,e.return)}catch(F){ke(e,e.return,F)}}break;case 1:wt(t,e),Tt(e),r&512&&n!==null&&Zn(n,n.return);break;case 5:if(wt(t,e),Tt(e),r&512&&n!==null&&Zn(n,n.return),e.flags&32){var a=e.stateNode;try{ir(a,"")}catch(F){ke(e,e.return,F)}}if(r&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,c=n!==null?n.memoizedProps:o,p=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{p==="input"&&o.type==="radio"&&o.name!=null&&Ki(a,o),Oo(p,c);var x=Oo(p,o);for(c=0;c<m.length;c+=2){var T=m[c],N=m[c+1];T==="style"?nl(a,N):T==="dangerouslySetInnerHTML"?el(a,N):T==="children"?ir(a,N):X(a,T,N,x)}switch(p){case"input":To(a,o);break;case"textarea":Xi(a,o);break;case"select":var E=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var L=o.value;L!=null?Pn(a,!!o.multiple,L,!1):E!==!!o.multiple&&(o.defaultValue!=null?Pn(a,!!o.multiple,o.defaultValue,!0):Pn(a,!!o.multiple,o.multiple?[]:"",!1))}a[Ar]=o}catch(F){ke(e,e.return,F)}}break;case 6:if(wt(t,e),Tt(e),r&4){if(e.stateNode===null)throw Error(l(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(F){ke(e,e.return,F)}}break;case 3:if(wt(t,e),Tt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{vr(t.containerInfo)}catch(F){ke(e,e.return,F)}break;case 4:wt(t,e),Tt(e);break;case 13:wt(t,e),Tt(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(oi=xe())),r&4&&wc(e);break;case 22:if(T=n!==null&&n.memoizedState!==null,e.mode&1?(Fe=(x=Fe)||T,wt(t,e),Fe=x):wt(t,e),Tt(e),r&8192){if(x=e.memoizedState!==null,(e.stateNode.isHidden=x)&&!T&&(e.mode&1)!==0)for(z=e,T=e.child;T!==null;){for(N=z=T;z!==null;){switch(E=z,L=E.child,E.tag){case 0:case 11:case 14:case 15:Fr(4,E,E.return);break;case 1:Zn(E,E.return);var D=E.stateNode;if(typeof D.componentWillUnmount=="function"){r=E,n=E.return;try{t=r,D.props=t.memoizedProps,D.state=t.memoizedState,D.componentWillUnmount()}catch(F){ke(r,n,F)}}break;case 5:Zn(E,E.return);break;case 22:if(E.memoizedState!==null){jc(N);continue}}L!==null?(L.return=E,z=L):jc(N)}T=T.sibling}e:for(T=null,N=e;;){if(N.tag===5){if(T===null){T=N;try{a=N.stateNode,x?(o=a.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(p=N.stateNode,m=N.memoizedProps.style,c=m!=null&&m.hasOwnProperty("display")?m.display:null,p.style.display=tl("display",c))}catch(F){ke(e,e.return,F)}}}else if(N.tag===6){if(T===null)try{N.stateNode.nodeValue=x?"":N.memoizedProps}catch(F){ke(e,e.return,F)}}else if((N.tag!==22&&N.tag!==23||N.memoizedState===null||N===e)&&N.child!==null){N.child.return=N,N=N.child;continue}if(N===e)break e;for(;N.sibling===null;){if(N.return===null||N.return===e)break e;T===N&&(T=null),N=N.return}T===N&&(T=null),N.sibling.return=N.return,N=N.sibling}}break;case 19:wt(t,e),Tt(e),r&4&&wc(e);break;case 21:break;default:wt(t,e),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(gc(n)){var r=n;break e}n=n.return}throw Error(l(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(ir(a,""),r.flags&=-33);var o=yc(e);ni(e,o,a);break;case 3:case 4:var c=r.stateNode.containerInfo,p=yc(e);ti(e,p,c);break;default:throw Error(l(161))}}catch(m){ke(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function wp(e,t,n){z=e,xc(e)}function xc(e,t,n){for(var r=(e.mode&1)!==0;z!==null;){var a=z,o=a.child;if(a.tag===22&&r){var c=a.memoizedState!==null||Va;if(!c){var p=a.alternate,m=p!==null&&p.memoizedState!==null||Fe;p=Va;var x=Fe;if(Va=c,(Fe=m)&&!x)for(z=a;z!==null;)c=z,m=c.child,c.tag===22&&c.memoizedState!==null?bc(a):m!==null?(m.return=c,z=m):bc(a);for(;o!==null;)z=o,xc(o),o=o.sibling;z=a,Va=p,Fe=x}Sc(e)}else(a.subtreeFlags&8772)!==0&&o!==null?(o.return=a,z=o):Sc(e)}}function Sc(e){for(;z!==null;){var t=z;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Fe||qa(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Fe)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:yt(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&ju(t,o,r);break;case 3:var c=t.updateQueue;if(c!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ju(t,c,n)}break;case 5:var p=t.stateNode;if(n===null&&t.flags&4){n=p;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var x=t.alternate;if(x!==null){var T=x.memoizedState;if(T!==null){var N=T.dehydrated;N!==null&&vr(N)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(l(163))}Fe||t.flags&512&&ei(t)}catch(E){ke(t,t.return,E)}}if(t===e){z=null;break}if(n=t.sibling,n!==null){n.return=t.return,z=n;break}z=t.return}}function jc(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,z=n;break}z=t.return}}function bc(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{qa(4,t)}catch(m){ke(t,n,m)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(m){ke(t,a,m)}}var o=t.return;try{ei(t)}catch(m){ke(t,o,m)}break;case 5:var c=t.return;try{ei(t)}catch(m){ke(t,c,m)}}}catch(m){ke(t,t.return,m)}if(t===e){z=null;break}var p=t.sibling;if(p!==null){p.return=t.return,z=p;break}z=t.return}}var kp=Math.ceil,Ka=ue.ReactCurrentDispatcher,ri=ue.ReactCurrentOwner,dt=ue.ReactCurrentBatchConfig,ne=0,Pe=null,be=null,Me=0,at=0,Jn=Kt(0),Te=0,Hr=null,jn=0,Qa=0,ai=0,Ur=null,Qe=null,oi=0,er=1/0,Dt=null,Ga=!1,si=null,en=null,Xa=!1,tn=null,Za=0,Br=0,ii=null,Ja=-1,eo=0;function Be(){return(ne&6)!==0?xe():Ja!==-1?Ja:Ja=xe()}function nn(e){return(e.mode&1)===0?1:(ne&2)!==0&&Me!==0?Me&-Me:rp.transition!==null?(eo===0&&(eo=yl()),eo):(e=le,e!==0||(e=window.event,e=e===void 0?16:El(e.type)),e)}function kt(e,t,n,r){if(50<Br)throw Br=0,ii=null,Error(l(185));pr(e,n,r),((ne&2)===0||e!==Pe)&&(e===Pe&&((ne&2)===0&&(Qa|=n),Te===4&&rn(e,Me)),Ge(e,r),n===1&&ne===0&&(t.mode&1)===0&&(er=xe()+500,Ta&&Gt()))}function Ge(e,t){var n=e.callbackNode;rh(e,t);var r=ua(e,e===Pe?Me:0);if(r===0)n!==null&&fl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&fl(n),t===1)e.tag===0?np(Ec.bind(null,e)):du(Ec.bind(null,e)),Zh(function(){(ne&6)===0&&Gt()}),n=null;else{switch(vl(r)){case 1:n=Fo;break;case 4:n=ml;break;case 16:n=oa;break;case 536870912:n=gl;break;default:n=oa}n=Mc(n,Cc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Cc(e,t){if(Ja=-1,eo=0,(ne&6)!==0)throw Error(l(327));var n=e.callbackNode;if(tr()&&e.callbackNode!==n)return null;var r=ua(e,e===Pe?Me:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=to(e,r);else{t=r;var a=ne;ne|=2;var o=Tc();(Pe!==e||Me!==t)&&(Dt=null,er=xe()+500,Cn(e,t));do try{jp();break}catch(p){_c(e,p)}while(!0);Cs(),Ka.current=o,ne=a,be!==null?t=0:(Pe=null,Me=0,t=Te)}if(t!==0){if(t===2&&(a=Ho(e),a!==0&&(r=a,t=li(e,a))),t===1)throw n=Hr,Cn(e,0),rn(e,r),Ge(e,xe()),n;if(t===6)rn(e,r);else{if(a=e.current.alternate,(r&30)===0&&!xp(a)&&(t=to(e,r),t===2&&(o=Ho(e),o!==0&&(r=o,t=li(e,o))),t===1))throw n=Hr,Cn(e,0),rn(e,r),Ge(e,xe()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(l(345));case 2:En(e,Qe,Dt);break;case 3:if(rn(e,r),(r&130023424)===r&&(t=oi+500-xe(),10<t)){if(ua(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){Be(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=fs(En.bind(null,e,Qe,Dt),t);break}En(e,Qe,Dt);break;case 4:if(rn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var c=31-ft(r);o=1<<c,c=t[c],c>a&&(a=c),r&=~o}if(r=a,r=xe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*kp(r/1960))-r,10<r){e.timeoutHandle=fs(En.bind(null,e,Qe,Dt),r);break}En(e,Qe,Dt);break;case 5:En(e,Qe,Dt);break;default:throw Error(l(329))}}}return Ge(e,xe()),e.callbackNode===n?Cc.bind(null,e):null}function li(e,t){var n=Ur;return e.current.memoizedState.isDehydrated&&(Cn(e,t).flags|=256),e=to(e,t),e!==2&&(t=Qe,Qe=n,t!==null&&ui(t)),e}function ui(e){Qe===null?Qe=e:Qe.push.apply(Qe,e)}function xp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!mt(o(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rn(e,t){for(t&=~ai,t&=~Qa,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ft(t),r=1<<n;e[n]=-1,t&=~r}}function Ec(e){if((ne&6)!==0)throw Error(l(327));tr();var t=ua(e,0);if((t&1)===0)return Ge(e,xe()),null;var n=to(e,t);if(e.tag!==0&&n===2){var r=Ho(e);r!==0&&(t=r,n=li(e,r))}if(n===1)throw n=Hr,Cn(e,0),rn(e,t),Ge(e,xe()),n;if(n===6)throw Error(l(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,En(e,Qe,Dt),Ge(e,xe()),null}function ci(e,t){var n=ne;ne|=1;try{return e(t)}finally{ne=n,ne===0&&(er=xe()+500,Ta&&Gt())}}function bn(e){tn!==null&&tn.tag===0&&(ne&6)===0&&tr();var t=ne;ne|=1;var n=dt.transition,r=le;try{if(dt.transition=null,le=1,e)return e()}finally{le=r,dt.transition=n,ne=t,(ne&6)===0&&Gt()}}function di(){at=Jn.current,pe(Jn)}function Cn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Xh(n)),be!==null)for(n=be.return;n!==null;){var r=n;switch(ks(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ea();break;case 3:Gn(),pe(Ve),pe(ze),Os();break;case 5:Ps(r);break;case 4:Gn();break;case 13:pe(ye);break;case 19:pe(ye);break;case 10:Es(r.type._context);break;case 22:case 23:di()}n=n.return}if(Pe=e,be=e=an(e.current,null),Me=at=t,Te=0,Hr=null,ai=Qa=jn=0,Qe=Ur=null,kn!==null){for(t=0;t<kn.length;t++)if(n=kn[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,o=n.pending;if(o!==null){var c=o.next;o.next=a,r.next=c}n.pending=r}kn=null}return e}function _c(e,t){do{var n=be;try{if(Cs(),Wa.current=Ua,Da){for(var r=ve.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Da=!1}if(Sn=0,Ne=_e=ve=null,Rr=!1,Lr=0,ri.current=null,n===null||n.return===null){Te=1,Hr=t,be=null;break}e:{var o=e,c=n.return,p=n,m=t;if(t=Me,p.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var x=m,T=p,N=T.tag;if((T.mode&1)===0&&(N===0||N===11||N===15)){var E=T.alternate;E?(T.updateQueue=E.updateQueue,T.memoizedState=E.memoizedState,T.lanes=E.lanes):(T.updateQueue=null,T.memoizedState=null)}var L=Zu(c);if(L!==null){L.flags&=-257,Ju(L,c,p,o,t),L.mode&1&&Xu(o,x,t),t=L,m=x;var D=t.updateQueue;if(D===null){var F=new Set;F.add(m),t.updateQueue=F}else D.add(m);break e}else{if((t&1)===0){Xu(o,x,t),hi();break e}m=Error(l(426))}}else if(ge&&p.mode&1){var Se=Zu(c);if(Se!==null){(Se.flags&65536)===0&&(Se.flags|=256),Ju(Se,c,p,o,t),js(Xn(m,p));break e}}o=m=Xn(m,p),Te!==4&&(Te=2),Ur===null?Ur=[o]:Ur.push(o),o=c;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var v=Qu(o,m,t);Su(o,v);break e;case 1:p=m;var g=o.type,k=o.stateNode;if((o.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(en===null||!en.has(k)))){o.flags|=65536,t&=-t,o.lanes|=t;var I=Gu(o,p,t);Su(o,I);break e}}o=o.return}while(o!==null)}Nc(n)}catch(U){t=U,be===n&&n!==null&&(be=n=n.return);continue}break}while(!0)}function Tc(){var e=Ka.current;return Ka.current=Ua,e===null?Ua:e}function hi(){(Te===0||Te===3||Te===2)&&(Te=4),Pe===null||(jn&268435455)===0&&(Qa&268435455)===0||rn(Pe,Me)}function to(e,t){var n=ne;ne|=2;var r=Tc();(Pe!==e||Me!==t)&&(Dt=null,Cn(e,t));do try{Sp();break}catch(a){_c(e,a)}while(!0);if(Cs(),ne=n,Ka.current=r,be!==null)throw Error(l(261));return Pe=null,Me=0,Te}function Sp(){for(;be!==null;)Ac(be)}function jp(){for(;be!==null&&!Kd();)Ac(be)}function Ac(e){var t=Oc(e.alternate,e,at);e.memoizedProps=e.pendingProps,t===null?Nc(e):be=t,ri.current=null}function Nc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=mp(n,t,at),n!==null){be=n;return}}else{if(n=gp(n,t),n!==null){n.flags&=32767,be=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Te=6,be=null;return}}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);Te===0&&(Te=5)}function En(e,t,n){var r=le,a=dt.transition;try{dt.transition=null,le=1,bp(e,t,n,r)}finally{dt.transition=a,le=r}return null}function bp(e,t,n,r){do tr();while(tn!==null);if((ne&6)!==0)throw Error(l(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(l(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(ah(e,o),e===Pe&&(be=Pe=null,Me=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Xa||(Xa=!0,Mc(oa,function(){return tr(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=dt.transition,dt.transition=null;var c=le;le=1;var p=ne;ne|=4,ri.current=null,vp(e,n),kc(n,e),$h(hs),ha=!!ds,hs=ds=null,e.current=n,wp(n),Qd(),ne=p,le=c,dt.transition=o}else e.current=n;if(Xa&&(Xa=!1,tn=e,Za=a),o=e.pendingLanes,o===0&&(en=null),Zd(n.stateNode),Ge(e,xe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(Ga)throw Ga=!1,e=si,si=null,e;return(Za&1)!==0&&e.tag!==0&&tr(),o=e.pendingLanes,(o&1)!==0?e===ii?Br++:(Br=0,ii=e):Br=0,Gt(),null}function tr(){if(tn!==null){var e=vl(Za),t=dt.transition,n=le;try{if(dt.transition=null,le=16>e?16:e,tn===null)var r=!1;else{if(e=tn,tn=null,Za=0,(ne&6)!==0)throw Error(l(331));var a=ne;for(ne|=4,z=e.current;z!==null;){var o=z,c=o.child;if((z.flags&16)!==0){var p=o.deletions;if(p!==null){for(var m=0;m<p.length;m++){var x=p[m];for(z=x;z!==null;){var T=z;switch(T.tag){case 0:case 11:case 15:Fr(8,T,o)}var N=T.child;if(N!==null)N.return=T,z=N;else for(;z!==null;){T=z;var E=T.sibling,L=T.return;if(mc(T),T===x){z=null;break}if(E!==null){E.return=L,z=E;break}z=L}}}var D=o.alternate;if(D!==null){var F=D.child;if(F!==null){D.child=null;do{var Se=F.sibling;F.sibling=null,F=Se}while(F!==null)}}z=o}}if((o.subtreeFlags&2064)!==0&&c!==null)c.return=o,z=c;else e:for(;z!==null;){if(o=z,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Fr(9,o,o.return)}var v=o.sibling;if(v!==null){v.return=o.return,z=v;break e}z=o.return}}var g=e.current;for(z=g;z!==null;){c=z;var k=c.child;if((c.subtreeFlags&2064)!==0&&k!==null)k.return=c,z=k;else e:for(c=g;z!==null;){if(p=z,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:qa(9,p)}}catch(U){ke(p,p.return,U)}if(p===c){z=null;break e}var I=p.sibling;if(I!==null){I.return=p.return,z=I;break e}z=p.return}}if(ne=a,Gt(),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(sa,e)}catch{}r=!0}return r}finally{le=n,dt.transition=t}}return!1}function Pc(e,t,n){t=Xn(n,t),t=Qu(e,t,1),e=Zt(e,t,1),t=Be(),e!==null&&(pr(e,1,t),Ge(e,t))}function ke(e,t,n){if(e.tag===3)Pc(e,e,n);else for(;t!==null;){if(t.tag===3){Pc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(en===null||!en.has(r))){e=Xn(n,e),e=Gu(t,e,1),t=Zt(t,e,1),e=Be(),t!==null&&(pr(t,1,e),Ge(t,e));break}}t=t.return}}function Cp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Be(),e.pingedLanes|=e.suspendedLanes&n,Pe===e&&(Me&n)===n&&(Te===4||Te===3&&(Me&130023424)===Me&&500>xe()-oi?Cn(e,0):ai|=n),Ge(e,t)}function Ic(e,t){t===0&&((e.mode&1)===0?t=1:(t=la,la<<=1,(la&130023424)===0&&(la=4194304)));var n=Be();e=Lt(e,t),e!==null&&(pr(e,t,n),Ge(e,n))}function Ep(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ic(e,n)}function _p(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(l(314))}r!==null&&r.delete(t),Ic(e,n)}var Oc;Oc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ve.current)Ke=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ke=!1,fp(e,t,n);Ke=(e.flags&131072)!==0}else Ke=!1,ge&&(t.flags&1048576)!==0&&hu(t,Na,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ya(e,t),e=t.pendingProps;var a=Bn(t,ze.current);Qn(t,n),a=Ls(null,t,r,e,a,n);var o=zs();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,qe(r)?(o=!0,_a(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,As(t),a.updater=Ba,t.stateNode=a,a._reactInternals=t,Bs(t,r,e,n),t=qs(null,t,r,!0,o,n)):(t.tag=0,ge&&o&&ws(t),Ue(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ya(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=Ap(r),e=yt(r,e),a){case 0:t=Vs(null,t,r,e,n);break e;case 1:t=oc(null,t,r,e,n);break e;case 11:t=ec(null,t,r,e,n);break e;case 14:t=tc(null,t,r,yt(r.type,e),n);break e}throw Error(l(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:yt(r,a),Vs(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:yt(r,a),oc(e,t,r,a,n);case 3:e:{if(sc(t),e===null)throw Error(l(387));r=t.pendingProps,o=t.memoizedState,a=o.element,xu(e,t),La(t,r,null,n);var c=t.memoizedState;if(r=c.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:c.cache,pendingSuspenseBoundaries:c.pendingSuspenseBoundaries,transitions:c.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=Xn(Error(l(423)),t),t=ic(e,t,r,n,a);break e}else if(r!==a){a=Xn(Error(l(424)),t),t=ic(e,t,r,n,a);break e}else for(rt=qt(t.stateNode.containerInfo.firstChild),nt=t,ge=!0,gt=null,n=wu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Vn(),r===a){t=Wt(e,t,n);break e}Ue(e,t,r,n)}t=t.child}return t;case 5:return bu(t),e===null&&Ss(t),r=t.type,a=t.pendingProps,o=e!==null?e.memoizedProps:null,c=a.children,ps(r,a)?c=null:o!==null&&ps(r,o)&&(t.flags|=32),ac(e,t),Ue(e,t,c,n),t.child;case 6:return e===null&&Ss(t),null;case 13:return lc(e,t,n);case 4:return Ns(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=qn(t,null,r,n):Ue(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:yt(r,a),ec(e,t,r,a,n);case 7:return Ue(e,t,t.pendingProps,n),t.child;case 8:return Ue(e,t,t.pendingProps.children,n),t.child;case 12:return Ue(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,o=t.memoizedProps,c=a.value,de(Oa,r._currentValue),r._currentValue=c,o!==null)if(mt(o.value,c)){if(o.children===a.children&&!Ve.current){t=Wt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var p=o.dependencies;if(p!==null){c=o.child;for(var m=p.firstContext;m!==null;){if(m.context===r){if(o.tag===1){m=zt(-1,n&-n),m.tag=2;var x=o.updateQueue;if(x!==null){x=x.shared;var T=x.pending;T===null?m.next=m:(m.next=T.next,T.next=m),x.pending=m}}o.lanes|=n,m=o.alternate,m!==null&&(m.lanes|=n),_s(o.return,n,t),p.lanes|=n;break}m=m.next}}else if(o.tag===10)c=o.type===t.type?null:o.child;else if(o.tag===18){if(c=o.return,c===null)throw Error(l(341));c.lanes|=n,p=c.alternate,p!==null&&(p.lanes|=n),_s(c,n,t),c=o.sibling}else c=o.child;if(c!==null)c.return=o;else for(c=o;c!==null;){if(c===t){c=null;break}if(o=c.sibling,o!==null){o.return=c.return,c=o;break}c=c.return}o=c}Ue(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,Qn(t,n),a=ut(a),r=r(a),t.flags|=1,Ue(e,t,r,n),t.child;case 14:return r=t.type,a=yt(r,t.pendingProps),a=yt(r.type,a),tc(e,t,r,a,n);case 15:return nc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:yt(r,a),Ya(e,t),t.tag=1,qe(r)?(e=!0,_a(t)):e=!1,Qn(t,n),qu(t,r,a),Bs(t,r,a,n),qs(null,t,r,!0,e,n);case 19:return cc(e,t,n);case 22:return rc(e,t,n)}throw Error(l(156,t.tag))};function Mc(e,t){return pl(e,t)}function Tp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ht(e,t,n,r){return new Tp(e,t,n,r)}function pi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ap(e){if(typeof e=="function")return pi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===St)return 11;if(e===jt)return 14}return 2}function an(e,t){var n=e.alternate;return n===null?(n=ht(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function no(e,t,n,r,a,o){var c=2;if(r=e,typeof e=="function")pi(e)&&(c=1);else if(typeof e=="string")c=5;else e:switch(e){case $e:return _n(n.children,a,o,t);case st:c=8,a|=8;break;case Ft:return e=ht(12,n,t,a|2),e.elementType=Ft,e.lanes=o,e;case Je:return e=ht(13,n,t,a),e.elementType=Je,e.lanes=o,e;case pt:return e=ht(19,n,t,a),e.elementType=pt,e.lanes=o,e;case we:return ro(n,a,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Pt:c=10;break e;case fn:c=9;break e;case St:c=11;break e;case jt:c=14;break e;case Ye:c=16,r=null;break e}throw Error(l(130,e==null?e:typeof e,""))}return t=ht(c,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function _n(e,t,n,r){return e=ht(7,e,r,t),e.lanes=n,e}function ro(e,t,n,r){return e=ht(22,e,r,t),e.elementType=we,e.lanes=n,e.stateNode={isHidden:!1},e}function fi(e,t,n){return e=ht(6,e,null,t),e.lanes=n,e}function mi(e,t,n){return t=ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Np(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Uo(0),this.expirationTimes=Uo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uo(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function gi(e,t,n,r,a,o,c,p,m){return e=new Np(e,t,n,p,m),t===1?(t=1,o===!0&&(t|=8)):t=0,o=ht(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},As(o),e}function Pp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:He,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Rc(e){if(!e)return Qt;e=e._reactInternals;e:{if(mn(e)!==e||e.tag!==1)throw Error(l(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(qe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(l(171))}if(e.tag===1){var n=e.type;if(qe(n))return uu(e,n,t)}return t}function Lc(e,t,n,r,a,o,c,p,m){return e=gi(n,r,!0,e,a,o,c,p,m),e.context=Rc(null),n=e.current,r=Be(),a=nn(n),o=zt(r,a),o.callback=t??null,Zt(n,o,a),e.current.lanes=a,pr(e,a,r),Ge(e,r),e}function ao(e,t,n,r){var a=t.current,o=Be(),c=nn(a);return n=Rc(n),t.context===null?t.context=n:t.pendingContext=n,t=zt(o,c),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Zt(a,t,c),e!==null&&(kt(e,a,c,o),Ra(e,a,c)),c}function oo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function zc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function yi(e,t){zc(e,t),(e=e.alternate)&&zc(e,t)}function Ip(){return null}var Wc=typeof reportError=="function"?reportError:function(e){console.error(e)};function vi(e){this._internalRoot=e}so.prototype.render=vi.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(l(409));ao(e,t,null,null)},so.prototype.unmount=vi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bn(function(){ao(null,e,null,null)}),t[It]=null}};function so(e){this._internalRoot=e}so.prototype.unstable_scheduleHydration=function(e){if(e){var t=xl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<$t.length&&t!==0&&t<$t[n].priority;n++);$t.splice(n,0,e),n===0&&bl(e)}};function wi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function io(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Dc(){}function Op(e,t,n,r,a){if(a){if(typeof r=="function"){var o=r;r=function(){var x=oo(c);o.call(x)}}var c=Lc(t,r,e,0,null,!1,!1,"",Dc);return e._reactRootContainer=c,e[It]=c.current,_r(e.nodeType===8?e.parentNode:e),bn(),c}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var p=r;r=function(){var x=oo(m);p.call(x)}}var m=gi(e,0,!1,null,null,!1,!1,"",Dc);return e._reactRootContainer=m,e[It]=m.current,_r(e.nodeType===8?e.parentNode:e),bn(function(){ao(t,m,n,r)}),m}function lo(e,t,n,r,a){var o=n._reactRootContainer;if(o){var c=o;if(typeof a=="function"){var p=a;a=function(){var m=oo(c);p.call(m)}}ao(t,c,e,a)}else c=Op(n,t,e,a,r);return oo(c)}wl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=hr(t.pendingLanes);n!==0&&(Bo(t,n|1),Ge(t,xe()),(ne&6)===0&&(er=xe()+500,Gt()))}break;case 13:bn(function(){var r=Lt(e,1);if(r!==null){var a=Be();kt(r,e,1,a)}}),yi(e,1)}},$o=function(e){if(e.tag===13){var t=Lt(e,134217728);if(t!==null){var n=Be();kt(t,e,134217728,n)}yi(e,134217728)}},kl=function(e){if(e.tag===13){var t=nn(e),n=Lt(e,t);if(n!==null){var r=Be();kt(n,e,t,r)}yi(e,t)}},xl=function(){return le},Sl=function(e,t){var n=le;try{return le=e,t()}finally{le=n}},Lo=function(e,t,n){switch(t){case"input":if(To(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=Ca(r);if(!a)throw Error(l(90));Vi(r),To(r,a)}}}break;case"textarea":Xi(e,n);break;case"select":t=n.value,t!=null&&Pn(e,!!n.multiple,t,!1)}},sl=ci,il=bn;var Mp={usingClientEntryPoint:!1,Events:[Nr,Hn,Ca,al,ol,ci]},$r={findFiberByHostInstance:gn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Rp={bundleType:$r.bundleType,version:$r.version,rendererPackageName:$r.rendererPackageName,rendererConfig:$r.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=dl(e),e===null?null:e.stateNode},findFiberByHostInstance:$r.findFiberByHostInstance||Ip,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uo.isDisabled&&uo.supportsFiber)try{sa=uo.inject(Rp),bt=uo}catch{}}return Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Mp,Xe.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!wi(t))throw Error(l(200));return Pp(e,t,null,n)},Xe.createRoot=function(e,t){if(!wi(e))throw Error(l(299));var n=!1,r="",a=Wc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=gi(e,1,!1,null,null,n,!1,r,a),e[It]=t.current,_r(e.nodeType===8?e.parentNode:e),new vi(t)},Xe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=dl(t),e=e===null?null:e.stateNode,e},Xe.flushSync=function(e){return bn(e)},Xe.hydrate=function(e,t,n){if(!io(t))throw Error(l(200));return lo(null,e,t,!0,n)},Xe.hydrateRoot=function(e,t,n){if(!wi(e))throw Error(l(405));var r=n!=null&&n.hydratedSources||null,a=!1,o="",c=Wc;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),t=Lc(t,null,e,1,n??null,a,!1,o,c),e[It]=t.current,_r(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new so(t)},Xe.render=function(e,t,n){if(!io(t))throw Error(l(200));return lo(null,e,t,!1,n)},Xe.unmountComponentAtNode=function(e){if(!io(e))throw Error(l(40));return e._reactRootContainer?(bn(function(){lo(null,null,e,!1,function(){e._reactRootContainer=null,e[It]=null})}),!0):!1},Xe.unstable_batchedUpdates=ci,Xe.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!io(n))throw Error(l(200));if(e==null||e._reactInternals===void 0)throw Error(l(38));return lo(e,t,n,!1,r)},Xe.version="18.3.1-next-f1338f8080-20240426",Xe}var qc;function ld(){if(qc)return Si.exports;qc=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(i){console.error(i)}}return s(),Si.exports=Vp(),Si.exports}var Kc;function qp(){if(Kc)return co;Kc=1;var s=ld();return co.createRoot=s.createRoot,co.hydrateRoot=s.hydrateRoot,co}var Kp=qp();ld();/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Kr(){return Kr=Object.assign?Object.assign.bind():function(s){for(var i=1;i<arguments.length;i++){var l=arguments[i];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(s[d]=l[d])}return s},Kr.apply(this,arguments)}var un;(function(s){s.Pop="POP",s.Push="PUSH",s.Replace="REPLACE"})(un||(un={}));const Qc="popstate";function Qp(s){s===void 0&&(s={});function i(d,h){let{pathname:f,search:w,hash:j}=d.location;return _i("",{pathname:f,search:w,hash:j},h.state&&h.state.usr||null,h.state&&h.state.key||"default")}function l(d,h){return typeof h=="string"?h:yo(h)}return Xp(i,l,null,s)}function Ce(s,i){if(s===!1||s===null||typeof s>"u")throw new Error(i)}function Ii(s,i){if(!s){typeof console<"u"&&console.warn(i);try{throw new Error(i)}catch{}}}function Gp(){return Math.random().toString(36).substr(2,8)}function Gc(s,i){return{usr:s.state,key:s.key,idx:i}}function _i(s,i,l,d){return l===void 0&&(l=null),Kr({pathname:typeof s=="string"?s:s.pathname,search:"",hash:""},typeof i=="string"?or(i):i,{state:l,key:i&&i.key||d||Gp()})}function yo(s){let{pathname:i="/",search:l="",hash:d=""}=s;return l&&l!=="?"&&(i+=l.charAt(0)==="?"?l:"?"+l),d&&d!=="#"&&(i+=d.charAt(0)==="#"?d:"#"+d),i}function or(s){let i={};if(s){let l=s.indexOf("#");l>=0&&(i.hash=s.substr(l),s=s.substr(0,l));let d=s.indexOf("?");d>=0&&(i.search=s.substr(d),s=s.substr(0,d)),s&&(i.pathname=s)}return i}function Xp(s,i,l,d){d===void 0&&(d={});let{window:h=document.defaultView,v5Compat:f=!1}=d,w=h.history,j=un.Pop,S=null,b=A();b==null&&(b=0,w.replaceState(Kr({},w.state,{idx:b}),""));function A(){return(w.state||{idx:null}).idx}function C(){j=un.Pop;let M=A(),te=M==null?null:M-b;b=M,S&&S({action:j,location:B.location,delta:te})}function O(M,te){j=un.Push;let se=_i(B.location,M,te);b=A()+1;let X=Gc(se,b),ue=B.createHref(se);try{w.pushState(X,"",ue)}catch(Ae){if(Ae instanceof DOMException&&Ae.name==="DataCloneError")throw Ae;h.location.assign(ue)}f&&S&&S({action:j,location:B.location,delta:1})}function H(M,te){j=un.Replace;let se=_i(B.location,M,te);b=A();let X=Gc(se,b),ue=B.createHref(se);w.replaceState(X,"",ue),f&&S&&S({action:j,location:B.location,delta:0})}function $(M){let te=h.location.origin!=="null"?h.location.origin:h.location.href,se=typeof M=="string"?M:yo(M);return se=se.replace(/ $/,"%20"),Ce(te,"No window.location.(origin|href) available to create URL for href: "+se),new URL(se,te)}let B={get action(){return j},get location(){return s(h,w)},listen(M){if(S)throw new Error("A history only accepts one active listener");return h.addEventListener(Qc,C),S=M,()=>{h.removeEventListener(Qc,C),S=null}},createHref(M){return i(h,M)},createURL:$,encodeLocation(M){let te=$(M);return{pathname:te.pathname,search:te.search,hash:te.hash}},push:O,replace:H,go(M){return w.go(M)}};return B}var Xc;(function(s){s.data="data",s.deferred="deferred",s.redirect="redirect",s.error="error"})(Xc||(Xc={}));function Zp(s,i,l){return l===void 0&&(l="/"),Jp(s,i,l)}function Jp(s,i,l,d){let h=typeof i=="string"?or(i):i,f=Oi(h.pathname||"/",l);if(f==null)return null;let w=ud(s);ef(w);let j=null;for(let S=0;j==null&&S<w.length;++S){let b=pf(f);j=cf(w[S],b)}return j}function ud(s,i,l,d){i===void 0&&(i=[]),l===void 0&&(l=[]),d===void 0&&(d="");let h=(f,w,j)=>{let S={relativePath:j===void 0?f.path||"":j,caseSensitive:f.caseSensitive===!0,childrenIndex:w,route:f};S.relativePath.startsWith("/")&&(Ce(S.relativePath.startsWith(d),'Absolute route path "'+S.relativePath+'" nested under path '+('"'+d+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),S.relativePath=S.relativePath.slice(d.length));let b=cn([d,S.relativePath]),A=l.concat(S);f.children&&f.children.length>0&&(Ce(f.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+b+'".')),ud(f.children,i,A,b)),!(f.path==null&&!f.index)&&i.push({path:b,score:lf(b,f.index),routesMeta:A})};return s.forEach((f,w)=>{var j;if(f.path===""||!((j=f.path)!=null&&j.includes("?")))h(f,w);else for(let S of cd(f.path))h(f,w,S)}),i}function cd(s){let i=s.split("/");if(i.length===0)return[];let[l,...d]=i,h=l.endsWith("?"),f=l.replace(/\?$/,"");if(d.length===0)return h?[f,""]:[f];let w=cd(d.join("/")),j=[];return j.push(...w.map(S=>S===""?f:[f,S].join("/"))),h&&j.push(...w),j.map(S=>s.startsWith("/")&&S===""?"/":S)}function ef(s){s.sort((i,l)=>i.score!==l.score?l.score-i.score:uf(i.routesMeta.map(d=>d.childrenIndex),l.routesMeta.map(d=>d.childrenIndex)))}const tf=/^:[\w-]+$/,nf=3,rf=2,af=1,of=10,sf=-2,Zc=s=>s==="*";function lf(s,i){let l=s.split("/"),d=l.length;return l.some(Zc)&&(d+=sf),i&&(d+=rf),l.filter(h=>!Zc(h)).reduce((h,f)=>h+(tf.test(f)?nf:f===""?af:of),d)}function uf(s,i){return s.length===i.length&&s.slice(0,-1).every((d,h)=>d===i[h])?s[s.length-1]-i[i.length-1]:0}function cf(s,i,l){let{routesMeta:d}=s,h={},f="/",w=[];for(let j=0;j<d.length;++j){let S=d[j],b=j===d.length-1,A=f==="/"?i:i.slice(f.length)||"/",C=df({path:S.relativePath,caseSensitive:S.caseSensitive,end:b},A),O=S.route;if(!C)return null;Object.assign(h,C.params),w.push({params:h,pathname:cn([f,C.pathname]),pathnameBase:vf(cn([f,C.pathnameBase])),route:O}),C.pathnameBase!=="/"&&(f=cn([f,C.pathnameBase]))}return w}function df(s,i){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[l,d]=hf(s.path,s.caseSensitive,s.end),h=i.match(l);if(!h)return null;let f=h[0],w=f.replace(/(.)\/+$/,"$1"),j=h.slice(1);return{params:d.reduce((b,A,C)=>{let{paramName:O,isOptional:H}=A;if(O==="*"){let B=j[C]||"";w=f.slice(0,f.length-B.length).replace(/(.)\/+$/,"$1")}const $=j[C];return H&&!$?b[O]=void 0:b[O]=($||"").replace(/%2F/g,"/"),b},{}),pathname:f,pathnameBase:w,pattern:s}}function hf(s,i,l){i===void 0&&(i=!1),l===void 0&&(l=!0),Ii(s==="*"||!s.endsWith("*")||s.endsWith("/*"),'Route path "'+s+'" will be treated as if it were '+('"'+s.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+s.replace(/\*$/,"/*")+'".'));let d=[],h="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(w,j,S)=>(d.push({paramName:j,isOptional:S!=null}),S?"/?([^\\/]+)?":"/([^\\/]+)"));return s.endsWith("*")?(d.push({paramName:"*"}),h+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):l?h+="\\/*$":s!==""&&s!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,i?void 0:"i"),d]}function pf(s){try{return s.split("/").map(i=>decodeURIComponent(i).replace(/\//g,"%2F")).join("/")}catch(i){return Ii(!1,'The URL path "'+s+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+i+").")),s}}function Oi(s,i){if(i==="/")return s;if(!s.toLowerCase().startsWith(i.toLowerCase()))return null;let l=i.endsWith("/")?i.length-1:i.length,d=s.charAt(l);return d&&d!=="/"?null:s.slice(l)||"/"}const ff=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,mf=s=>ff.test(s);function gf(s,i){i===void 0&&(i="/");let{pathname:l,search:d="",hash:h=""}=typeof s=="string"?or(s):s,f;if(l)if(mf(l))f=l;else{if(l.includes("//")){let w=l;l=l.replace(/\/\/+/g,"/"),Ii(!1,"Pathnames cannot have embedded double slashes - normalizing "+(w+" -> "+l))}l.startsWith("/")?f=Jc(l.substring(1),"/"):f=Jc(l,i)}else f=i;return{pathname:f,search:wf(d),hash:kf(h)}}function Jc(s,i){let l=i.replace(/\/+$/,"").split("/");return s.split("/").forEach(h=>{h===".."?l.length>1&&l.pop():h!=="."&&l.push(h)}),l.length>1?l.join("/"):"/"}function Ci(s,i,l,d){return"Cannot include a '"+s+"' character in a manually specified "+("`to."+i+"` field ["+JSON.stringify(d)+"].  Please separate it out to the ")+("`to."+l+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function yf(s){return s.filter((i,l)=>l===0||i.route.path&&i.route.path.length>0)}function dd(s,i){let l=yf(s);return i?l.map((d,h)=>h===l.length-1?d.pathname:d.pathnameBase):l.map(d=>d.pathnameBase)}function hd(s,i,l,d){d===void 0&&(d=!1);let h;typeof s=="string"?h=or(s):(h=Kr({},s),Ce(!h.pathname||!h.pathname.includes("?"),Ci("?","pathname","search",h)),Ce(!h.pathname||!h.pathname.includes("#"),Ci("#","pathname","hash",h)),Ce(!h.search||!h.search.includes("#"),Ci("#","search","hash",h)));let f=s===""||h.pathname==="",w=f?"/":h.pathname,j;if(w==null)j=l;else{let C=i.length-1;if(!d&&w.startsWith("..")){let O=w.split("/");for(;O[0]==="..";)O.shift(),C-=1;h.pathname=O.join("/")}j=C>=0?i[C]:"/"}let S=gf(h,j),b=w&&w!=="/"&&w.endsWith("/"),A=(f||w===".")&&l.endsWith("/");return!S.pathname.endsWith("/")&&(b||A)&&(S.pathname+="/"),S}const cn=s=>s.join("/").replace(/\/\/+/g,"/"),vf=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/"),wf=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,kf=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s;function xf(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}const pd=["post","put","patch","delete"];new Set(pd);const Sf=["get",...pd];new Set(Sf);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Qr(){return Qr=Object.assign?Object.assign.bind():function(s){for(var i=1;i<arguments.length;i++){var l=arguments[i];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(s[d]=l[d])}return s},Qr.apply(this,arguments)}const Mi=P.createContext(null),jf=P.createContext(null),An=P.createContext(null),wo=P.createContext(null),pn=P.createContext({outlet:null,matches:[],isDataRoute:!1}),fd=P.createContext(null);function bf(s,i){let{relative:l}=i===void 0?{}:i;Gr()||Ce(!1);let{basename:d,navigator:h}=P.useContext(An),{hash:f,pathname:w,search:j}=gd(s,{relative:l}),S=w;return d!=="/"&&(S=w==="/"?d:cn([d,w])),h.createHref({pathname:S,search:j,hash:f})}function Gr(){return P.useContext(wo)!=null}function Xr(){return Gr()||Ce(!1),P.useContext(wo).location}function md(s){P.useContext(An).static||P.useLayoutEffect(s)}function Cf(){let{isDataRoute:s}=P.useContext(pn);return s?Df():Ef()}function Ef(){Gr()||Ce(!1);let s=P.useContext(Mi),{basename:i,future:l,navigator:d}=P.useContext(An),{matches:h}=P.useContext(pn),{pathname:f}=Xr(),w=JSON.stringify(dd(h,l.v7_relativeSplatPath)),j=P.useRef(!1);return md(()=>{j.current=!0}),P.useCallback(function(b,A){if(A===void 0&&(A={}),!j.current)return;if(typeof b=="number"){d.go(b);return}let C=hd(b,JSON.parse(w),f,A.relative==="path");s==null&&i!=="/"&&(C.pathname=C.pathname==="/"?i:cn([i,C.pathname])),(A.replace?d.replace:d.push)(C,A.state,A)},[i,d,w,f,s])}function _f(){let{matches:s}=P.useContext(pn),i=s[s.length-1];return i?i.params:{}}function gd(s,i){let{relative:l}=i===void 0?{}:i,{future:d}=P.useContext(An),{matches:h}=P.useContext(pn),{pathname:f}=Xr(),w=JSON.stringify(dd(h,d.v7_relativeSplatPath));return P.useMemo(()=>hd(s,JSON.parse(w),f,l==="path"),[s,w,f,l])}function Tf(s,i){return Af(s,i)}function Af(s,i,l,d){Gr()||Ce(!1);let{navigator:h}=P.useContext(An),{matches:f}=P.useContext(pn),w=f[f.length-1],j=w?w.params:{};w&&w.pathname;let S=w?w.pathnameBase:"/";w&&w.route;let b=Xr(),A;if(i){var C;let M=typeof i=="string"?or(i):i;S==="/"||(C=M.pathname)!=null&&C.startsWith(S)||Ce(!1),A=M}else A=b;let O=A.pathname||"/",H=O;if(S!=="/"){let M=S.replace(/^\//,"").split("/");H="/"+O.replace(/^\//,"").split("/").slice(M.length).join("/")}let $=Zp(s,{pathname:H}),B=Mf($&&$.map(M=>Object.assign({},M,{params:Object.assign({},j,M.params),pathname:cn([S,h.encodeLocation?h.encodeLocation(M.pathname).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?S:cn([S,h.encodeLocation?h.encodeLocation(M.pathnameBase).pathname:M.pathnameBase])})),f,l,d);return i&&B?P.createElement(wo.Provider,{value:{location:Qr({pathname:"/",search:"",hash:"",state:null,key:"default"},A),navigationType:un.Pop}},B):B}function Nf(){let s=Wf(),i=xf(s)?s.status+" "+s.statusText:s instanceof Error?s.message:JSON.stringify(s),l=s instanceof Error?s.stack:null,h={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return P.createElement(P.Fragment,null,P.createElement("h2",null,"Unexpected Application Error!"),P.createElement("h3",{style:{fontStyle:"italic"}},i),l?P.createElement("pre",{style:h},l):null,null)}const Pf=P.createElement(Nf,null);class If extends P.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,l){return l.location!==i.location||l.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:l.error,location:l.location,revalidation:i.revalidation||l.revalidation}}componentDidCatch(i,l){console.error("React Router caught the following error during render",i,l)}render(){return this.state.error!==void 0?P.createElement(pn.Provider,{value:this.props.routeContext},P.createElement(fd.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Of(s){let{routeContext:i,match:l,children:d}=s,h=P.useContext(Mi);return h&&h.static&&h.staticContext&&(l.route.errorElement||l.route.ErrorBoundary)&&(h.staticContext._deepestRenderedBoundaryId=l.route.id),P.createElement(pn.Provider,{value:i},d)}function Mf(s,i,l,d){var h;if(i===void 0&&(i=[]),l===void 0&&(l=null),d===void 0&&(d=null),s==null){var f;if(!l)return null;if(l.errors)s=l.matches;else if((f=d)!=null&&f.v7_partialHydration&&i.length===0&&!l.initialized&&l.matches.length>0)s=l.matches;else return null}let w=s,j=(h=l)==null?void 0:h.errors;if(j!=null){let A=w.findIndex(C=>C.route.id&&(j==null?void 0:j[C.route.id])!==void 0);A>=0||Ce(!1),w=w.slice(0,Math.min(w.length,A+1))}let S=!1,b=-1;if(l&&d&&d.v7_partialHydration)for(let A=0;A<w.length;A++){let C=w[A];if((C.route.HydrateFallback||C.route.hydrateFallbackElement)&&(b=A),C.route.id){let{loaderData:O,errors:H}=l,$=C.route.loader&&O[C.route.id]===void 0&&(!H||H[C.route.id]===void 0);if(C.route.lazy||$){S=!0,b>=0?w=w.slice(0,b+1):w=[w[0]];break}}}return w.reduceRight((A,C,O)=>{let H,$=!1,B=null,M=null;l&&(H=j&&C.route.id?j[C.route.id]:void 0,B=C.route.errorElement||Pf,S&&(b<0&&O===0?(Ff("route-fallback"),$=!0,M=null):b===O&&($=!0,M=C.route.hydrateFallbackElement||null)));let te=i.concat(w.slice(0,O+1)),se=()=>{let X;return H?X=B:$?X=M:C.route.Component?X=P.createElement(C.route.Component,null):C.route.element?X=C.route.element:X=A,P.createElement(Of,{match:C,routeContext:{outlet:A,matches:te,isDataRoute:l!=null},children:X})};return l&&(C.route.ErrorBoundary||C.route.errorElement||O===0)?P.createElement(If,{location:l.location,revalidation:l.revalidation,component:B,error:H,children:se(),routeContext:{outlet:null,matches:te,isDataRoute:!0}}):se()},null)}var yd=function(s){return s.UseBlocker="useBlocker",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s}(yd||{}),vd=function(s){return s.UseBlocker="useBlocker",s.UseLoaderData="useLoaderData",s.UseActionData="useActionData",s.UseRouteError="useRouteError",s.UseNavigation="useNavigation",s.UseRouteLoaderData="useRouteLoaderData",s.UseMatches="useMatches",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s.UseRouteId="useRouteId",s}(vd||{});function Rf(s){let i=P.useContext(Mi);return i||Ce(!1),i}function Lf(s){let i=P.useContext(jf);return i||Ce(!1),i}function zf(s){let i=P.useContext(pn);return i||Ce(!1),i}function wd(s){let i=zf(),l=i.matches[i.matches.length-1];return l.route.id||Ce(!1),l.route.id}function Wf(){var s;let i=P.useContext(fd),l=Lf(),d=wd();return i!==void 0?i:(s=l.errors)==null?void 0:s[d]}function Df(){let{router:s}=Rf(yd.UseNavigateStable),i=wd(vd.UseNavigateStable),l=P.useRef(!1);return md(()=>{l.current=!0}),P.useCallback(function(h,f){f===void 0&&(f={}),l.current&&(typeof h=="number"?s.navigate(h):s.navigate(h,Qr({fromRouteId:i},f)))},[s,i])}const ed={};function Ff(s,i,l){ed[s]||(ed[s]=!0)}function Hf(s,i){s==null||s.v7_startTransition,s==null||s.v7_relativeSplatPath}function po(s){Ce(!1)}function Uf(s){let{basename:i="/",children:l=null,location:d,navigationType:h=un.Pop,navigator:f,static:w=!1,future:j}=s;Gr()&&Ce(!1);let S=i.replace(/^\/*/,"/"),b=P.useMemo(()=>({basename:S,navigator:f,static:w,future:Qr({v7_relativeSplatPath:!1},j)}),[S,j,f,w]);typeof d=="string"&&(d=or(d));let{pathname:A="/",search:C="",hash:O="",state:H=null,key:$="default"}=d,B=P.useMemo(()=>{let M=Oi(A,S);return M==null?null:{location:{pathname:M,search:C,hash:O,state:H,key:$},navigationType:h}},[S,A,C,O,H,$,h]);return B==null?null:P.createElement(An.Provider,{value:b},P.createElement(wo.Provider,{children:l,value:B}))}function Bf(s){let{children:i,location:l}=s;return Tf(Ti(i),l)}new Promise(()=>{});function Ti(s,i){i===void 0&&(i=[]);let l=[];return P.Children.forEach(s,(d,h)=>{if(!P.isValidElement(d))return;let f=[...i,h];if(d.type===P.Fragment){l.push.apply(l,Ti(d.props.children,f));return}d.type!==po&&Ce(!1),!d.props.index||!d.props.children||Ce(!1);let w={id:d.props.id||f.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,loader:d.props.loader,action:d.props.action,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(w.children=Ti(d.props.children,f)),l.push(w)}),l}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ai(){return Ai=Object.assign?Object.assign.bind():function(s){for(var i=1;i<arguments.length;i++){var l=arguments[i];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(s[d]=l[d])}return s},Ai.apply(this,arguments)}function $f(s,i){if(s==null)return{};var l={},d=Object.keys(s),h,f;for(f=0;f<d.length;f++)h=d[f],!(i.indexOf(h)>=0)&&(l[h]=s[h]);return l}function Yf(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function Vf(s,i){return s.button===0&&(!i||i==="_self")&&!Yf(s)}const qf=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Kf="6";try{window.__reactRouterVersion=Kf}catch{}const Qf="startTransition",td=Bp[Qf];function Gf(s){let{basename:i,children:l,future:d,window:h}=s,f=P.useRef();f.current==null&&(f.current=Qp({window:h,v5Compat:!0}));let w=f.current,[j,S]=P.useState({action:w.action,location:w.location}),{v7_startTransition:b}=d||{},A=P.useCallback(C=>{b&&td?td(()=>S(C)):S(C)},[S,b]);return P.useLayoutEffect(()=>w.listen(A),[w,A]),P.useEffect(()=>Hf(d),[d]),P.createElement(Uf,{basename:i,children:l,location:j.location,navigationType:j.action,navigator:w,future:d})}const Xf=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Zf=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Le=P.forwardRef(function(i,l){let{onClick:d,relative:h,reloadDocument:f,replace:w,state:j,target:S,to:b,preventScrollReset:A,viewTransition:C}=i,O=$f(i,qf),{basename:H}=P.useContext(An),$,B=!1;if(typeof b=="string"&&Zf.test(b)&&($=b,Xf))try{let X=new URL(window.location.href),ue=b.startsWith("//")?new URL(X.protocol+b):new URL(b),Ae=Oi(ue.pathname,H);ue.origin===X.origin&&Ae!=null?b=Ae+ue.search+ue.hash:B=!0}catch{}let M=bf(b,{relative:h}),te=Jf(b,{replace:w,state:j,target:S,preventScrollReset:A,relative:h,viewTransition:C});function se(X){d&&d(X),X.defaultPrevented||te(X)}return P.createElement("a",Ai({},O,{href:$||M,onClick:B||f?d:se,ref:l,target:S}))});var nd;(function(s){s.UseScrollRestoration="useScrollRestoration",s.UseSubmit="useSubmit",s.UseSubmitFetcher="useSubmitFetcher",s.UseFetcher="useFetcher",s.useViewTransitionState="useViewTransitionState"})(nd||(nd={}));var rd;(function(s){s.UseFetcher="useFetcher",s.UseFetchers="useFetchers",s.UseScrollRestoration="useScrollRestoration"})(rd||(rd={}));function Jf(s,i){let{target:l,replace:d,state:h,preventScrollReset:f,relative:w,viewTransition:j}=i===void 0?{}:i,S=Cf(),b=Xr(),A=gd(s,{relative:w});return P.useCallback(C=>{if(Vf(C,l)){C.preventDefault();let O=d!==void 0?d:yo(b)===yo(A);S(s,{replace:O,state:h,preventScrollReset:f,relative:w,viewTransition:j})}},[b,S,A,d,h,l,s,f,w,j])}/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),kd=(...s)=>s.filter((i,l,d)=>!!i&&d.indexOf(i)===l).join(" ");/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tm={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=P.forwardRef(({color:s="currentColor",size:i=24,strokeWidth:l=2,absoluteStrokeWidth:d,className:h="",children:f,iconNode:w,...j},S)=>P.createElement("svg",{ref:S,...tm,width:i,height:i,stroke:s,strokeWidth:d?Number(l)*24/Number(i):l,className:kd("lucide",h),...j},[...w.map(([b,A])=>P.createElement(b,A)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=(s,i)=>{const l=P.forwardRef(({className:d,...h},f)=>P.createElement(nm,{ref:f,iconNode:i,className:kd(`lucide-${em(s)}`,d),...h}));return l.displayName=`${s}`,l};/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=K("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=K("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xd=K("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sd=K("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ri=K("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=K("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=K("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=K("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=K("CalendarClock",[["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",key:"1osxxc"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M3 10h5",key:"r794hk"}],["path",{d:"M17.5 17.5 16 16.3V14",key:"akvzfd"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=K("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=K("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ko=K("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=K("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=K("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=K("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=K("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pm=K("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=K("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mm=K("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gm=K("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jd=K("HardDrive",[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ym=K("Headset",[["path",{d:"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",key:"12oyoe"}],["path",{d:"M21 16v2a4 4 0 0 1-4 4h-5",key:"1x7m43"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vm=K("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=K("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const km=K("KeyRound",[["path",{d:"M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z",key:"167ctg"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xo=K("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xm=K("LifeBuoy",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.93 4.93 4.24 4.24",key:"1ymg45"}],["path",{d:"m14.83 9.17 4.24-4.24",key:"1cb5xl"}],["path",{d:"m14.83 14.83 4.24 4.24",key:"q42g0n"}],["path",{d:"m9.17 14.83-4.24 4.24",key:"bqpfvv"}],["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=K("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Li=K("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=K("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=K("MessagesSquare",[["path",{d:"M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z",key:"jj09z8"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1",key:"1cx29u"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=K("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=K("MousePointer2",[["path",{d:"m4 4 7.07 17 2.51-7.39L21 11.07z",key:"1vqm48"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cd=K("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=K("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _m=K("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zr=K("Plug",[["path",{d:"M12 22v-5",key:"1ega77"}],["path",{d:"M9 8V2",key:"14iosj"}],["path",{d:"M15 8V2",key:"18g5xt"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z",key:"osxo6l"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=K("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ed=K("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=K("ScrollText",[["path",{d:"M15 12h-5",key:"r7krc0"}],["path",{d:"M15 8h-5",key:"1khuty"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4",key:"zz82l3"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",key:"1ph1d7"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=K("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ar=K("Server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _d=K("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Td=K("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=K("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=K("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=K("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zi=K("UsersRound",[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wi=K("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.394.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ad=K("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Nt=(...s)=>s.filter(Boolean).join(" "),Di=[{id:"agent",term:"Agent",short:"An AI teammate with one job: its own name, instructions, skills, apps and memory.",more:"An agent does work in your tools and reports back. A company usually has several, one per job.",page:"key-ideas"},{id:"ai-model",term:"AI model",short:'The software that reads text and writes a reply. It is the "brain" an agent borrows for each step.',more:"Also called a large language model (LLM). The model does not remember you or keep your files: the agent sends it what it needs each time.",page:"how-ai-models-work"},{id:"api",term:"API",short:"A door one piece of software opens so another can ask it for data or to do something.",more:"When an agent reads your calendar, it calls the calendar app’s API with the permission you gave it.",page:"how-connections-work"},{id:"app",term:"App (connection)",short:"An outside tool, such as Gmail or HubSpot, that you let an agent use.",more:"A connected account belongs to the agent, not to one person: anyone who can use that agent can ask it to act with that account.",page:"how-connections-work"},{id:"approval",term:"Approval",short:"A pause where your agent waits for a person’s OK before work goes out or a command runs.",page:"approvals"},{id:"backup-model",term:"Backup model",short:"The second model that answers when an agent’s usual model cannot.",page:"openrouter-and-models"},{id:"box",term:"Box",short:"Your company’s own private server, where your agents live and work.",more:'The dashboard calls it "your team’s computer". One box belongs to one company and is not shared with any other customer.',page:"your-own-box"},{id:"bucket",term:"Bucket",short:"A folder in cloud storage where files are kept.",more:"Each box has two: a private one for files, and a public one that holds profile pictures only.",page:"storage"},{id:"context",term:"Context",short:"Everything the agent hands the model for one step: your message, recent chat, instructions and what its tools found.",page:"how-ai-models-work"},{id:"dashboard",term:"Dashboard",short:"The website where you chat with your agents and manage them: agenthatchers.ai.",page:"dashboard-tour"},{id:"encryption",term:"Encryption",short:"Scrambling data so only someone with the right key can read it.",more:'"In transit" means while it travels between computers. "At rest" means while it is stored on a disk.',page:"security-overview"},{id:"engine",term:"Engine",short:"The software that runs an agent: it keeps the conversation, calls the model and uses the tools.",more:"Ours is Hermes Agent, an open-source engine by Nous Research, with our additions on top.",page:"what-is-hermes"},{id:"firewall",term:"Firewall",short:"A filter in front of a server that decides which connections may come in.",more:"The firewall of every box lets nothing in from the public internet.",page:"private-network"},{id:"gateway",term:"Gateway",short:"The part of the engine that receives messages for an agent and passes back its replies.",page:"inside-a-box"},{id:"hatch",term:"Hatch",short:"To create a new box, or a new agent. A newly hatched box is set up from nothing in one go.",page:"hosting-and-updates"},{id:"hatchy",term:"Hatchy",short:'Agent Hatchers’ help agent. It is on every box and answers "how do I…?" questions.',more:"Hatchy explains and points the way. It does not do your work: your own agents do.",page:"key-ideas"},{id:"hermes",term:"Hermes",short:"Hermes Agent, the open-source agent engine by Nous Research that every box runs.",page:"what-is-hermes"},{id:"knowledge",term:"Knowledge",short:"Files and notes an agent can look things up in, shared by the whole team.",more:"The agent reads them only when a question needs them, so they do not use up AI on every message.",page:"knowledge-and-memory"},{id:"marketplace",term:"Marketplace",short:"A shelf of ready-made agents you can add in a click.",page:"create-an-agent"},{id:"mcp",term:"MCP",short:"Model Context Protocol: an open standard for plugging tools and apps into AI agents.",more:'Think of it as a universal socket. An app that "speaks MCP" can be offered to an agent as a set of tools.',page:"how-connections-work"},{id:"memory",term:"Memory",short:"Short notes an agent keeps about you and your work, so you do not have to repeat yourself.",more:"What an agent remembers from your dashboard chats is yours: the dashboard does not show it to teammates, the account owner included. In Slack or Teams, everyone who talks to the agent shares one memory.",page:"knowledge-and-memory"},{id:"open-source",term:"Open source",short:"Software whose code is published for anyone to read, check and build on.",page:"open-source"},{id:"openrouter",term:"OpenRouter",short:"A service that passes an agent’s request to the chosen AI model, whichever company makes it.",more:"One connection reaches many models, so a model can be swapped or backed up without rebuilding anything.",page:"openrouter-and-models"},{id:"owner-side",term:"Owner side",short:"The account owner plus Engineers and Managers: the people who can change agents, apps and the team.",page:"team-and-roles"},{id:"personality",term:"Personality and rules",short:"The written instructions that say who an agent is, how it speaks and what it must never do.",page:"key-ideas"},{id:"private-network",term:"Private network",short:"A closed, encrypted network that only approved devices can join. Ours is built with Tailscale.",page:"private-network"},{id:"prompt-injection",term:"Prompt injection",short:"A trick where text an agent reads (an email, a web page) pretends to be an instruction.",page:"safeguards"},{id:"recurring-job",term:"Recurring job",short:"Work an agent does on a timer, such as a morning briefing. Also called a schedule.",page:"recurring-jobs"},{id:"restricted-agent",term:"Restricted agent",short:"An agent that never hands work to other agents or takes work from them. Use it for sensitive jobs.",page:"access-and-roles"},{id:"role",term:"Role",short:"What a person on your team is allowed to do: Owner, Engineer, Manager or a teammate role.",page:"team-and-roles"},{id:"server",term:"Server",short:"A computer in a data centre that is always on and runs software for you.",page:"your-own-box"},{id:"skill",term:"Skill",short:"A written how-to that teaches an agent to do one kind of task your way.",more:"A skill is plain text, like a checklist for a new starter. The agent opens it when a task calls for it.",page:"teach-a-skill"},{id:"tailscale",term:"Tailscale",short:"The product we use to build the private, encrypted network between our servers.",page:"private-network"},{id:"token",term:"Token",short:"A small piece of text, about three-quarters of a word. AI use is counted in tokens.",page:"how-ai-models-work"},{id:"tool",term:"Tool",short:'One action an agent can take, such as "search the web", "read a file" or "create a calendar event".',page:"how-ai-models-work"},{id:"two-factor",term:"Two-factor authentication (2FA)",short:"A second step at sign-in, usually a 6-digit code from an app on your phone.",page:"access-and-roles"},{id:"virtual-machine",term:"Virtual machine",short:"A full computer that exists as software inside a bigger machine in a data centre.",more:"Each box is its own virtual machine, with its own disk and operating system.",page:"your-own-box"},{id:"workboard",term:"Workboard",short:"A board that shows every task your agents are working on, from to-do to done.",more:'For the Owner side. Open it from a review page with "Open in Workboard", or from search.',page:"approvals"}],Mm="/learn/assets/logo-DN-YJLP0.svg",So="public",jo="",bo="/",Rm="How Agent Hatchers works, from the first idea to the wiring. Start anywhere: every page explains its own words.",Lm={},Fi="https://agenthatchers.ai",nr="https://agenthatchers.com",Nd=`${Fi}/learn`,zm="For customers: opens in the dashboard, after sign-in",Wm=[],Dm="learn-theme";function Fm(){const[s,i]=P.useState(()=>document.documentElement.classList.contains("dark"));return P.useEffect(()=>{document.documentElement.classList.toggle("dark",s)},[s]),[s,()=>{i(d=>{try{localStorage.setItem(Dm,d?"light":"dark")}catch{}return!d})}]}function Hm({children:s}){const[i,l]=Fm();return u.jsxs("div",{className:"site",children:[u.jsx("a",{href:"#learn-main",className:"site-skip",children:"Skip to the page"}),u.jsx("header",{className:"site-bar",children:u.jsxs("div",{className:"site-bar-in",children:[u.jsxs("a",{href:nr,className:"site-brand",children:[u.jsx("img",{src:Mm,alt:"",width:28,height:28}),u.jsx("span",{children:"Agent Hatchers"})]}),u.jsxs("nav",{className:"site-links","aria-label":"Agent Hatchers",children:[u.jsx("a",{href:nr,className:"site-link site-wide",children:"Website"}),u.jsx("a",{href:`${nr}/pricing.html`,className:"site-link site-wide",children:"Pricing"}),u.jsx("button",{type:"button",className:"site-icon",onClick:l,"aria-label":i?"Use the light theme":"Use the dark theme",children:i?u.jsx(Pm,{"aria-hidden":"true"}):u.jsx(bm,{"aria-hidden":"true"})}),u.jsx("a",{href:Fi,className:"site-cta",children:"Sign in"})]})]})}),u.jsx("main",{id:"learn-main",className:"site-main",children:s}),u.jsxs("footer",{className:"site-foot",children:[u.jsx("span",{children:"© Agent Hatchers Pty Ltd"}),u.jsx("a",{href:`${nr}/privacy-policy.html`,children:"Privacy"}),u.jsx("a",{href:`${nr}/terms-of-service.html`,children:"Terms"}),u.jsx("a",{href:`${nr}/providers.html`,children:"Providers"}),u.jsx("a",{href:"mailto:support@agenthatchers.com",children:"support@agenthatchers.com"})]})]})}function Um({to:s,children:i}){return u.jsx("a",{href:`${Fi}${s}`,target:"_blank",rel:"noreferrer",title:"Opens in the dashboard, after sign-in",className:"learn-link",children:i})}const Bm=`---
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

`,$m=`---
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
`,Ym="",Vm=`---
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
`,qm=`---
title: Approvals
summary: How your agent asks before it acts, and how you answer.
level: Everyday
updated: 2026-12-16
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

Some actions cannot be approved at all. See [Built-in safeguards](learn:safeguards).

## Decide what should need approval

You set this in plain words, in a skill or in the agent's personality: "Never send an email to a customer without my approval."

- **Usually fine without asking**: reading, searching, summarising, drafting, internal reports.
- **Ask first**: sending anything outside the company, changing or deleting records, anything involving money.
`,Km=`---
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
`,Qm=`---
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
`,Gm=`---
title: Connect an app
summary: Give an agent access to the software you already use.
level: Everyday
updated: 2026-12-16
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

A new Outlook connection starts on **Can send**. To keep a person in the loop, the Owner side switches it to **Drafts only** on the agent's **Integrations** tab, under Outlook's name: the agent writes the email and leaves it in Drafts for you to send. Gmail is read-only for now, so there is nothing to switch.

## The app I need is not listed

Click **Request an app** at the top of the Apps page, or **Request this** on a card under **Not available yet**. We check whether it can be connected safely and tell you. For databases and your own systems, see [Databases and custom systems](learn:databases-and-custom-systems).

Next: [How connections work](learn:how-connections-work).
`,Xm=`---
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
`,Zm=`---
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
`,Jm="",eg=`---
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
`,tg=`---
title: Common questions
summary: Short answers to what people ask most, with a link to the full page.
level: Basics
updated: 2026-12-16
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
**A:** With Gmail, no: it is read-only for now. With Outlook, yes, unless it is set to **Drafts only**; a new connection starts on **Can send**. See [Connect an app](learn:connect-an-app).

## Plan and practical

**Q:** Can we run this on our own hardware?
**A:** A self-hosted plan is offered on request. Ask us.

**Q:** What happens to our data if we cancel?
**A:** Agents stop, you have 14 days to ask for a handover, then the box and storage are deleted. See [Backups and deletion](learn:backups-and-deletion).

**Q:** How do I get help?
**A:** Ask Hatchy, the help agent in the sidebar under your own agents: it explains, it does not do your work. Or email us: account menu → **Help** → **Email support**.
`,ng=`---
title: Glossary
summary: Every term used in these pages, in plain words.
level: Basics
updated: 2026-12-16
editions: public customer staff
---

Words that are underlined anywhere in Learn link here. Each entry ends with the page that explains it properly.
`,rg="",ag="",og=`---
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
`,sg=`---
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
`,ig="",lg=`---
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
`,ug=`---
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
`,cg="",dg=`---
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
`,hg=`---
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

`,pg=`---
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
`,fg=`---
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
`,mg=`---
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
`,gg="",yg=`---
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
`,vg=`---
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
`,wg=`---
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
`,kg="",xg=`---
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
`,Sg=`---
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
`,jg="",bg=`---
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
`,Cg=`---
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
`,Eg=`---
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
`,_g=`---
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
`,Tg=`---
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
`,Ag=Object.assign({"./content/access-and-roles.md":Bm,"./content/ai-and-your-data.md":$m,"./content/ai-usage-and-limits.md":Ym,"./content/app-catalog.md":Vm,"./content/approvals.md":qm,"./content/architecture.md":Km,"./content/backups-and-deletion.md":Qm,"./content/connect-an-app.md":Gm,"./content/create-an-agent.md":Xm,"./content/dashboard-tour.md":Zm,"./content/data-map.md":Jm,"./content/databases-and-custom-systems.md":eg,"./content/faq.md":tg,"./content/glossary.md":ng,"./content/guides.md":rg,"./content/hosting-and-updates.md":ag,"./content/how-ai-models-work.md":og,"./content/how-connections-work.md":sg,"./content/inside-a-box.md":ig,"./content/key-ideas.md":lg,"./content/knowledge-and-memory.md":ug,"./content/life-of-a-request.md":cg,"./content/open-source.md":dg,"./content/openrouter-and-models.md":hg,"./content/private-network.md":pg,"./content/recurring-jobs.md":fg,"./content/references.md":mg,"./content/safeguards.md":gg,"./content/security-overview.md":yg,"./content/slack-and-teams.md":vg,"./content/storage.md":wg,"./content/support-access.md":kg,"./content/teach-a-skill.md":xg,"./content/team-and-roles.md":Sg,"./content/usage-and-plan.md":jg,"./content/what-is-agent-hatchers.md":bg,"./content/what-is-hermes.md":Cg,"./content/whats-new.md":Eg,"./content/why-agent-hatchers.md":_g,"./content/your-own-box.md":Tg}),Ng=["public","customer","staff"],Pg=s=>Ng.includes(s),Pd=s=>s.split(/[\s,]+/).filter(Pg);function Ig(s){const i=/^---\n([\s\S]*?)\n---/.exec(s.replace(/\r\n/g,`
`)),l=i&&/^editions:(.*)$/m.exec(i[1]);return l?Pd(l[1]):["staff"]}function Og(s,i){if(!Ig(s).includes(i))return;const l=[];let d=!0;for(const h of s.replace(/\r\n/g,`
`).split(`
`)){const f=/^::::only\s+(.+)$/.exec(h);f?d=Pd(f[1]).includes(i):/^::::\s*$/.test(h)?d=!0:d&&l.push(h)}return l.join(`
`)}const Mg=["note","tip","warning","key","example","staff"],Rg=/(`[^`\n]+`)|(\*\*[^\n]+?\*\*)|(\[\[[^\]\n]+\]\])|(\[[^\]\n]+\]\([^)\s]+\))|(\*[^*\s][^*\n]*?\*)/;function At(s){const i=[];let l=s;for(;l;){const d=Rg.exec(l);if(!d){i.push({t:"text",v:l});break}d.index>0&&i.push({t:"text",v:l.slice(0,d.index)});const h=d[0];if(d[1])i.push({t:"code",v:h.slice(1,-1)});else if(d[2])i.push({t:"strong",c:At(h.slice(2,-2))});else if(d[3]){const[f,w]=h.slice(2,-2).split("|");i.push({t:"term",id:Lg(f),label:(w??f).trim()})}else if(d[4]){const f=h.lastIndexOf("](");i.push({t:"link",href:h.slice(f+2,-1),c:At(h.slice(1,f))})}else i.push({t:"em",c:At(h.slice(1,-1))});l=l.slice(d.index+h.length)}return i}function ln(s){return s.map(i=>i.t==="text"||i.t==="code"?i.v:i.t==="term"?i.label:ln(i.c)).join("")}const Lg=s=>s.trim().toLowerCase().replace(/\s+/g,"-");function zg(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"section"}const Id=/^```(\S*)\s*$/,ad=/^:::([a-z-]+)(?:[ \t]+(.*))?$/,Od=/^(#{1,4})\s+(.+?)\s*#*\s*$/,fo=/^(\s*)([-*]|\d+[.)])\s+(.*)$/,Md=/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/,ho=s=>s.length-s.trimStart().length,sn=s=>s.trim()==="";function Wg(s,i){return Id.test(s)||s.startsWith(":::")||Od.test(s)||fo.test(s)||s.startsWith(">")||/^-{3,}\s*$/.test(s)||s.trimStart().startsWith("|")&&i!==void 0&&Md.test(i)}const od=s=>s.trim().replace(/^\|/,"").replace(/\|$/,"").split("\\|").join("").split("|").map(i=>At(i.trim().split("").join("|")));function mo(s,i){const l=[];let d=0;for(;d<s.length;){const h=s[d];if(sn(h)){d+=1;continue}const f=Id.exec(h);if(f){const C=[];for(d+=1;d<s.length&&!/^```\s*$/.test(s[d]);)C.push(s[d]),d+=1;d+=1,l.push({t:"code",lang:f[1],v:C.join(`
`)});continue}const w=ad.exec(h);if(w){const C=[];let O=1;for(d+=1;d<s.length;){if(ad.test(s[d]))O+=1;else if(/^:::\s*$/.test(s[d])&&(O-=1,O===0))break;C.push(s[d]),d+=1}d+=1;const H=w[1],$=(w[2]??"").trim();Mg.includes(H)?l.push({t:"callout",kind:H,title:$,c:mo(C,i)}):l.push({t:"component",name:H,arg:$,body:C.join(`
`)});continue}const j=Od.exec(h);if(j){const C=At(j[2]),O=ln(C),H=zg(O),$=i.get(H)??0;i.set(H,$+1),l.push({t:"heading",level:Math.max(2,j[1].length),id:$?`${H}-${$+1}`:H,text:O,c:C}),d+=1;continue}if(/^-{3,}\s*$/.test(h)){l.push({t:"hr"}),d+=1;continue}if(h.trimStart().startsWith("|")&&d+1<s.length&&Md.test(s[d+1])){const C=od(h),O=[];for(d+=2;d<s.length&&s[d].trimStart().startsWith("|");)O.push(od(s[d])),d+=1;l.push({t:"table",head:C,rows:O});continue}if(h.startsWith(">")){const C=[];for(;d<s.length&&s[d].startsWith(">");)C.push(s[d].replace(/^>\s?/,"")),d+=1;l.push({t:"quote",c:mo(C,i)});continue}const S=fo.exec(h);if(S){const C=S[1].length,O=/\d/.test(S[2]),H=[];for(;d<s.length;){const $=fo.exec(s[d]);if(!$||$[1].length!==C||/\d/.test($[2])!==O)break;const B=[$[3]];for(d+=1;d<s.length;){if(sn(s[d])){let X=d;for(;X<s.length&&sn(s[X]);)X+=1;if(X<s.length&&ho(s[X])>C){B.push(""),d+=1;continue}break}if(ho(s[d])<=C)break;B.push(s[d]),d+=1}const M=Math.min(...B.slice(1).filter(X=>!sn(X)).map(ho),99);H.push(mo(B.map((X,ue)=>ue===0?X:X.slice(Math.min(M,ho(X)))),i));let te=d;for(;te<s.length&&sn(s[te]);)te+=1;const se=te<s.length?fo.exec(s[te]):null;se&&se[1].length===C&&/\d/.test(se[2])===O&&(d=te)}l.push({t:"list",ordered:O,items:H});continue}const b=[h.trim()];for(d+=1;d<s.length&&!sn(s[d])&&!Wg(s[d],s[d+1]);)b.push(s[d].trim()),d+=1;const A=b.findIndex(C=>C.startsWith("**A:**"));b[0].startsWith("**Q:**")&&A>0?l.push({t:"qa",q:At(b.slice(0,A).join(" ").replace(/^\*\*Q:\*\*\s*/,"")),a:At(b.slice(A).join(" ").replace(/^\*\*A:\*\*\s*/,""))}):l.push({t:"p",c:At(b.join(" "))})}return l}function Co(s){let i=s.replace(/\r\n?/g,`
`);const l={},d=/^---\n([\s\S]*?)\n---\n/.exec(i);if(d){for(const b of d[1].split(`
`)){const A=b.indexOf(":");A>0&&(l[b.slice(0,A).trim()]=b.slice(A+1).trim())}i=i.slice(d[0].length)}const h=i.split(`
`);let f="";const w=h.findIndex(b=>!sn(b));w>=0&&/^#\s+/.test(h[w])&&(f=ln(At(h[w].replace(/^#\s+/,"").trim())),h.splice(0,w+1));const j=h.findIndex(b=>!sn(b)),S=j>=0?/^Last checked:\s*(\d{4}-\d{2}-\d{2})\s*$/.exec(h[j]):null;return S&&(l.checked=l.checked??S[1],h.splice(j,1)),{meta:l,title:f,blocks:mo(h,new Map)}}function Dg(s){const i=[];for(const l of s)l.t==="heading"&&l.level<=3&&i.push({id:l.id,text:l.text,level:l.level});return i}function sd(s){const i=[],l=d=>{for(const h of d)switch(h.t){case"heading":i.push(h.text);break;case"p":i.push(ln(h.c));break;case"qa":i.push(ln(h.q),ln(h.a));break;case"list":h.items.forEach(l);break;case"table":i.push(...h.head.map(ln),...h.rows.flat().map(ln));break;case"quote":case"callout":l(h.c);break;case"code":i.push(h.v);break;case"component":(h.name==="cards"||h.name==="steps")&&l(Co(h.body).blocks);break}};return l(s),i.join(" ").replace(/\s+/g," ")}const Vr=s=>s.replace(/^.*\//,"").replace(/\.md$/,"");function Rd(s,i,l=!1){const d=Co(i),h=d.blocks.find(w=>w.t==="p"),f=sd(d.blocks);return{slug:s,title:d.meta.title||d.title||s,summary:d.meta.summary||(h&&h.t==="p"?sd([h]):""),level:d.meta.level||(l?"Everyday":""),time:d.meta.time||`${Math.max(1,Math.round(f.split(" ").length/200))} min`,updated:d.meta.updated||d.meta.checked||"",doc:d,toc:Dg(d.blocks),text:f,guide:l||void 0}}const Ld=s=>Object.assign(Object.create(null),Object.fromEntries(s)),Ze=Ld(Object.entries(Ag).flatMap(([s,i])=>{const l=Og(i,So);return l?[[Vr(s),Rd(Vr(s),l)]]:[]}));Ze.glossary&&(Ze.glossary.text+=` ${Di.map(s=>`${s.term} ${s.short} ${s.more??""}`).join(" ")}`);const Fg=s=>s.startsWith("guides/")?!!Hi[s.slice(7)]:!!Ze[s],Hi=Ld(Object.entries(Lm).filter(([s])=>Vr(s).toLowerCase()!=="readme").map(([s,i])=>[Vr(s),Rd(`guides/${Vr(s)}`,i,!0)])),Ni=Object.values(Hi).sort((s,i)=>s.title.localeCompare(i.title));function Hg(s,i){const l=s.toLowerCase().split(/\s+/).filter(Boolean);if(!l.length)return[];const d=[];for(const h of i){const f=h.title.toLowerCase(),w=`${h.summary} ${h.text}`.toLowerCase();if(!l.every(A=>f.includes(A)||w.includes(A)))continue;const j=w.indexOf(l[0]),S=Math.max(0,j-40),b=`${h.summary} ${h.text}`;d.push({doc:h,rank:l.every(A=>f.includes(A))?0:1,snippet:j<0?h.summary:`${S>0?"…":""}${b.slice(S,S+120).trim()}…`})}return d.sort((h,f)=>h.rank-f.rank).slice(0,12)}function Ug(){const s=[...Di].sort((i,l)=>i.term.localeCompare(l.term));return u.jsx("dl",{className:"learn-glossary",children:s.map(i=>u.jsxs("div",{id:i.id,children:[u.jsx("dt",{children:i.term}),u.jsxs("dd",{children:[i.short," ",i.more,i.page&&Ze[i.page]&&u.jsxs(u.Fragment,{children:[" ",u.jsx(Le,{to:`${jo}/${i.page}`,className:"learn-link",children:Ze[i.page].title})]})]})]},i.id))})}function Y({icon:s,title:i,sub:l,tone:d="plain",n:h}){return u.jsxs("div",{className:Nt("learn-node",`learn-tone-${d}`),children:[h!==void 0&&u.jsx("span",{className:"learn-node-n","aria-hidden":"true",children:h}),s&&u.jsx(s,{"aria-hidden":"true",className:"learn-node-icon"}),u.jsxs("div",{children:[u.jsx("p",{className:"learn-node-title",children:i}),l&&u.jsx("p",{className:"learn-node-sub",children:l})]})]})}function xt({title:s,note:i,tone:l="plain",children:d,row:h}){return u.jsxs("section",{className:Nt("learn-zone",`learn-tone-${l}`),children:[u.jsxs("p",{className:"learn-zone-title",children:[s,i&&u.jsx("span",{className:"learn-zone-note",children:i})]}),u.jsx("div",{className:h?"learn-zone-row":"learn-zone-col",children:d})]})}function Re({label:s,blocked:i,both:l,dashed:d}){return u.jsxs("div",{className:Nt("learn-arrow",i&&"learn-arrow-blocked",d&&"learn-arrow-dashed"),children:[s&&u.jsx("span",{className:"learn-arrow-label",children:s}),u.jsxs("span",{className:"learn-arrow-line","aria-hidden":"true",children:[l&&u.jsx("span",{className:"learn-arrow-tail"}),i&&u.jsx("span",{className:"learn-arrow-x",children:"✕"}),u.jsx("span",{className:"learn-arrow-head"})]}),u.jsx("span",{className:"learn-sr",children:i?"blocked from":l?"talks both ways with":"goes to"})]})}const dn=({children:s,wrap:i})=>u.jsx("div",{className:Nt("learn-flow",i&&"learn-flow-wrap"),children:s}),Ui=({children:s})=>u.jsx("div",{className:"learn-stack",children:s}),Bg={};function $g(){return u.jsx("div",{className:"learn-tall",children:u.jsxs(dn,{children:[u.jsxs(xt,{title:"People",row:!0,children:[u.jsx(Y,{icon:zi,title:"Your team",sub:"Ask for work in the dashboard"}),u.jsx(Y,{icon:Om,title:"Owner side",sub:"Sets agents up and manages them",tone:"muted"})]}),u.jsx(Re,{label:"sign in"}),u.jsx(Y,{icon:xo,title:"The dashboard",sub:"Checks who you are and what you may do",tone:"accent"}),u.jsx(Re,{label:"private network",both:!0}),u.jsxs(xt,{title:"Your box",note:"one company, one private server",tone:"accent",row:!0,children:[u.jsx(Y,{icon:xm,title:"Hatchy",sub:"Help agent",tone:"muted"}),u.jsx(Y,{icon:Nn,title:"Your agents",sub:"One per job"})]}),u.jsx(Re,{label:"only what the task needs",both:!0}),u.jsxs(xt,{title:"Outside services",row:!0,children:[u.jsx(Y,{icon:Tn,title:"AI models",sub:"Think and write"}),u.jsx(Y,{icon:Zr,title:"Your apps",sub:"Email, calendar, CRM…"}),u.jsx(Y,{icon:jd,title:"File storage",sub:"Private files, and public profile pictures"})]})]})})}function Yg(){return u.jsxs("div",{className:"learn-anatomy",children:[u.jsxs("div",{className:"learn-anatomy-core",children:[u.jsx(Nn,{"aria-hidden":"true"}),u.jsx("p",{children:"One agent"}),u.jsx("span",{children:"one job"})]}),u.jsxs("div",{className:"learn-anatomy-grid",children:[u.jsx(Y,{icon:Am,title:"Personality and rules",sub:"Who it is and what it must never do"}),u.jsx(Y,{icon:Wi,title:"Skills",sub:"How-tos for the tasks you teach it"}),u.jsx(Y,{icon:Ri,title:"Knowledge",sub:"Files it can look things up in"}),u.jsx(Y,{icon:om,title:"Memory",sub:"Notes it keeps about each person"}),u.jsx(Y,{icon:Zr,title:"Apps",sub:"The tools you let it use"}),u.jsx(Y,{icon:im,title:"Recurring jobs",sub:"Work it does on a timer"})]})]})}function Vg(){return u.jsxs(dn,{wrap:!0,children:[u.jsx(Y,{n:1,icon:bd,title:"You ask",sub:"A message in a chat"}),u.jsx(Re,{}),u.jsx(Y,{n:2,icon:_d,title:"The dashboard checks",sub:"Signed in? Allowed to use this agent?"}),u.jsx(Re,{}),u.jsx(Y,{n:3,icon:Nn,title:"Your agent gathers context",sub:"Instructions, recent chat, memory, skills",tone:"accent"}),u.jsx(Re,{}),u.jsx(Y,{n:4,icon:Tn,title:"The model decides",sub:"Write a reply, or use a tool first"}),u.jsx(Re,{label:"repeats until done",both:!0}),u.jsx(Y,{n:5,icon:Wi,title:"Tools do the work",sub:"Read a file, search, call an app",tone:"accent"}),u.jsx(Re,{}),u.jsx(Y,{n:6,icon:Td,title:"You get the result",sub:"A reply, a file, or something to approve",tone:"ok"})]})}function qg(){const s=(i,l,d="plain")=>u.jsxs("div",{className:Nt("learn-agent",`learn-tone-${d}`),children:[u.jsxs("p",{className:"learn-agent-name",children:[u.jsx(Nn,{"aria-hidden":"true"})," ",i]}),u.jsx("p",{className:"learn-node-sub",children:l}),u.jsxs("ul",{children:[u.jsx("li",{children:"Personality and rules"}),u.jsx("li",{children:"Skills and Knowledge"}),u.jsx("li",{children:"Memory and chats"}),u.jsx("li",{children:"Recurring jobs"})]})]});return u.jsxs(xt,{title:"Your box",note:"a private server for your company only",tone:"accent",children:[u.jsxs("div",{className:"learn-agents",children:[s("Hatchy","Help agent, managed by us","muted"),s("Your agent","Does your everyday work"),s("Another agent","One more job, kept apart")]}),u.jsxs("div",{className:"learn-zone-row",children:[u.jsx(Y,{icon:Ed,title:"Gateway",sub:"One per agent: takes chats in, runs its timers"}),u.jsx(Y,{icon:Wi,title:"Settings",sub:"Skills, schedules and files"}),u.jsx(Y,{icon:Li,title:"Tools",sub:"Files, web, code and a browser"})]}),u.jsx(Y,{icon:ar,title:"The engine (Hermes) and the operating system",sub:"Kept up to date for you every night",tone:"muted"})]})}function Kg(){return u.jsxs("div",{className:"learn-net",children:[u.jsxs(dn,{children:[u.jsx(Y,{icon:gm,title:"The public internet",sub:"Anyone, anywhere",tone:"bad"}),u.jsx(Re,{blocked:!0,label:"nothing gets in"}),u.jsx(xt,{title:"Private network",note:"encrypted, approved devices only",tone:"accent",children:u.jsx(Y,{icon:ar,title:"Your box",sub:"No door open to the internet"})})]}),u.jsxs(dn,{children:[u.jsx(Y,{icon:zi,title:"You and your team",sub:"In a browser"}),u.jsx(Re,{label:"HTTPS"}),u.jsx(Y,{icon:xo,title:"The dashboard",sub:"The one public door. Sign-in required",tone:"accent"}),u.jsx(Re,{label:"private network",both:!0}),u.jsx(Y,{icon:ar,title:"Your box",sub:"Answers only inside the network",tone:"accent"})]}),u.jsxs(dn,{children:[u.jsx(Y,{icon:ym,title:"Our support staff",sub:"A short, named list of people",tone:"muted"}),u.jsx(Re,{label:"private network, logged",dashed:!0}),u.jsx(Y,{icon:ar,title:"Your box",sub:"For support and maintenance",tone:"accent"})]})]})}function Qg(){return u.jsxs("div",{className:"learn-datamap",children:[u.jsxs(xt,{title:"In Australia",note:"Sydney",tone:"ok",children:[u.jsx(Y,{icon:ar,title:"Your box",sub:"Chats, agent memory, schedules, working files, app connections, logs"}),u.jsx(Y,{icon:jd,title:"File storage",sub:"Private: uploads and files agents made. Public: profile pictures only"}),u.jsx(Y,{icon:rm,title:"Backups",sub:"A daily backup of your box"})]}),u.jsxs("div",{className:"learn-datamap-out",children:[u.jsx(xt,{title:"Our dashboard server",tone:"plain",children:u.jsx(Y,{icon:xo,title:"The dashboard",sub:"Accounts, teams, notifications, billing records"})}),u.jsx(xt,{title:"Outside Australia",tone:"warn",children:u.jsx(Y,{icon:Tn,title:"AI model providers",sub:"Your message and the context for that step. Not used for training"})}),u.jsxs(xt,{title:"Your own services",tone:"plain",children:[u.jsx(Y,{icon:Zr,title:"Connected apps",sub:"Gmail, Drive, Outlook and others: the agent reads and acts with the account you connected"}),u.jsx(Y,{icon:bd,title:"Message channels",sub:"Replies and files sent there are kept by that service"})]})]})]})}function Gg(){return u.jsxs("div",{className:"learn-models",children:[u.jsxs(dn,{children:[u.jsx(Y,{icon:Nn,title:"Your agent",sub:"Sends the context for one step"}),u.jsx(Re,{}),u.jsx(Y,{icon:Ed,title:"OpenRouter",sub:"One key per box, with a monthly limit",tone:"accent"}),u.jsx(Re,{}),u.jsxs(Ui,{children:[u.jsx(Y,{icon:Tn,title:"The agent’s model",sub:"Everyday tasks or Complex tasks"}),u.jsx(Y,{icon:Tn,title:"Backup model",sub:"Answers if the first cannot",tone:"muted"})]})]}),u.jsxs("div",{className:"learn-meter",role:"img","aria-label":"AI this month: normal, then a smaller model near the limit, paused when used up",children:[u.jsxs("div",{className:"learn-meter-bar",children:[u.jsx("span",{className:"learn-meter-ok",children:"Normal"}),u.jsx("span",{className:"learn-meter-warn",children:"Smaller model"})]}),u.jsxs("div",{className:"learn-meter-scale",children:[u.jsx("span",{children:"0%"}),u.jsx("span",{children:"100%: paused until the 1st"})]})]})]})}function Xg(){return u.jsxs(dn,{children:[u.jsx(Y,{icon:ar,title:"Your box",sub:"Stores files in its own storage account",tone:"accent"}),u.jsx(Re,{}),u.jsxs(Ui,{children:[u.jsx(xt,{title:"Private storage",note:"for your company only",tone:"ok",children:u.jsx(Y,{icon:mm,title:"Uploads and files your agents made",sub:"Never public. You open them through the dashboard after signing in"})}),u.jsx(xt,{title:"Public storage",note:"pictures only",tone:"plain",children:u.jsx(Y,{icon:vm,title:"Agent profile pictures",sub:"So the sign-in page can show them. Nothing else goes here"})})]})]})}function Zg(){return u.jsxs(dn,{children:[u.jsx(Y,{icon:Nn,title:"An agent",sub:"Decides it needs the app"}),u.jsx(Re,{label:"asks for a tool"}),u.jsx(Y,{icon:Zr,title:"The connector",sub:"Offers the app’s actions as tools (MCP)",tone:"accent"}),u.jsx(Re,{label:"with the permission you gave",both:!0}),u.jsxs(Ui,{children:[u.jsx(Y,{icon:dm,title:"A cloud app",sub:"Email, calendar, CRM, accounting"}),u.jsx(Y,{icon:pm,title:"A database",sub:"Read rows, run a query"}),u.jsx(Y,{icon:sm,title:"Your own system",sub:"Anything with an API"})]})]})}function Jg(){return u.jsxs("div",{className:"learn-layers",children:[u.jsx(Y,{icon:zi,title:"You",sub:"Ask in plain words"}),u.jsx(Y,{icon:xo,title:"Agent Hatchers",sub:"The dashboard, set-up, support, safety rails",tone:"accent"}),u.jsx(Y,{icon:Nn,title:"Hermes, the engine",sub:"Runs each agent: conversation, tools, memory, timers"}),u.jsx(Y,{icon:Tn,title:"AI models",sub:"Read and write text, one step at a time",tone:"muted"}),u.jsx(Y,{icon:Cd,title:"Your apps and data",sub:"Where the work actually happens",tone:"muted"})]})}const ey={"big-picture":$g,"agent-anatomy":Yg,"request-flow":Vg,"inside-box":qg,"private-network":Kg,"data-map":Qg,"model-routing":Gg,storage:Xg,connections:Zg,layers:Jg,...Bg},ty=3400,rr={play:"Play",pause:"Pause",replay:"Play again",back:"Previous step",next:"Next step",note:"Simplified picture of the screen, not a recording."};function ny({el:s,label:i,active:l,typing:d}){return u.jsxs("div",{className:Nt("wt-el",`wt-${s.kind}`,l&&"wt-active"),style:{left:`${s.x}%`,top:`${s.y}%`,width:`${s.w}%`,height:`${s.h}%`},children:[i!==void 0&&i!==""&&u.jsx("span",{className:d?"wt-typing":void 0,children:i}),l&&u.jsx("span",{className:"wt-ring","aria-hidden":"true"})]})}function ry({script:s}){const[i,l]=P.useState(0),[d,h]=P.useState(!1),f=P.useRef(),w=s.steps.length-1,j=s.steps[i];P.useEffect(()=>{if(d)return f.current=setTimeout(()=>{i>=w?h(!1):l(i+1)},ty),()=>clearTimeout(f.current)},[d,i,w]);const S=P.useMemo(()=>{const H={};return s.steps.slice(0,i+1).forEach($=>{Object.entries($.set??{}).forEach(([B,M])=>{H[`${$.screen}/${B}`]=M})}),H},[s,i]),b=s.screens[j.screen]??[],A=b.find(H=>H.id===j.target),C={"--wt-x":A?A.x+A.w/2:50,"--wt-y":A?A.y+A.h/2:50},O=H=>{h(!1),l(Math.min(w,Math.max(0,H)))};return u.jsxs("figure",{className:"learn-walkthrough","aria-label":`Walkthrough: ${s.title}`,children:[u.jsxs("div",{className:"wt-bar",children:[u.jsxs("span",{className:"wt-dots","aria-hidden":"true",children:[u.jsx("i",{}),u.jsx("i",{}),u.jsx("i",{})]}),u.jsx("span",{className:"wt-title",children:s.title}),u.jsxs("span",{className:"wt-count",children:[i+1," / ",s.steps.length]})]}),u.jsx("div",{className:"wt-stage","aria-hidden":"true",children:u.jsxs("div",{className:"wt-canvas",style:C,children:[b.map(H=>{var B;const $=S[`${j.screen}/${H.id}`];return $==="hide"||H.appears&&$===void 0?null:u.jsx(ny,{el:H,label:$??H.label,active:H.id===j.target,typing:H.id===j.target&&((B=j.set)==null?void 0:B[H.id])!==void 0&&H.kind==="field"},`${j.screen}/${H.id}`)}),A&&u.jsx(Cm,{className:"wt-pointer",style:{left:`${A.x+A.w*.6}%`,top:`${A.y+A.h*.55}%`}})]})}),u.jsxs("figcaption",{className:"wt-caption",children:[u.jsxs("p",{role:"status",children:[u.jsx("span",{className:"wt-step-n",children:i+1}),u.jsx("span",{children:u.jsx(ot,{nodes:At(j.caption)})})]}),u.jsxs("div",{className:"wt-controls",children:[u.jsx("button",{type:"button",onClick:()=>O(i-1),disabled:i===0,"aria-label":rr.back,children:u.jsx(um,{"aria-hidden":"true"})}),i>=w&&!d?u.jsxs("button",{type:"button",className:"wt-play",onClick:()=>{l(0),h(!0)},children:[u.jsx(Tm,{"aria-hidden":"true"})," ",rr.replay]}):u.jsxs("button",{type:"button",className:"wt-play",onClick:()=>h(!d),children:[d?u.jsx(Em,{"aria-hidden":"true"}):u.jsx(_m,{"aria-hidden":"true"}),d?rr.pause:rr.play]}),u.jsx("button",{type:"button",onClick:()=>O(i+1),disabled:i===w,"aria-label":rr.next,children:u.jsx(ko,{"aria-hidden":"true"})}),u.jsx("span",{className:"wt-progress","aria-hidden":"true",children:s.steps.map((H,$)=>u.jsx("i",{className:$<=i?"wt-on":void 0},$))})]}),u.jsx("p",{className:"wt-note",children:rr.note})]})]})}const je=(s=[])=>[{id:"rail",kind:"rail",x:0,y:0,w:20,h:100},{id:"search",kind:"row",x:1.5,y:4,w:17,h:6,label:"Search"},{id:"home",kind:"row",x:1.5,y:11,w:17,h:6,label:"Home"},{id:"new-chat",kind:"row",x:1.5,y:18,w:17,h:6,label:"New chat"},{id:"agents",kind:"text",x:2,y:27,w:16,h:5,label:"Agents"},{id:"your-agent",kind:"face",x:1.5,y:33,w:17,h:7,label:"Your agent"},{id:"hatchy",kind:"face",x:1.5,y:41,w:17,h:7,label:"Hatchy"},{id:"new-agent",kind:"row",x:1.5,y:57,w:17,h:6,label:"+ New agent"},{id:"apps",kind:"row",x:1.5,y:78,w:17,h:6,label:"Connect apps"},{id:"account",kind:"face",x:1.5,y:89,w:17,h:7,label:"Your name"},...s],Ee=s=>[{id:"page",kind:"panel",x:20,y:0,w:80,h:100},{id:"page-title",kind:"heading",x:25,y:7,w:50,h:8,label:s}],Jr=(s,i=70)=>[{id:"shade",kind:"shade",x:0,y:0,w:100,h:100},{id:"dialog",kind:"dialog",x:28,y:(100-i)/2,w:44,h:i},{id:"dialog-title",kind:"heading",x:31,y:(100-i)/2+4,w:38,h:8,label:s}],ay={id:"create-agent",title:"Create a new agent",screens:{home:[...je(),...Ee("Good morning")],form:[...je(),...Ee("Good morning"),...Jr("New agent",66),{id:"name-label",kind:"text",x:31,y:30,w:38,h:5,label:"Name"},{id:"name",kind:"field",x:31,y:35,w:38,h:8,label:""},{id:"what-label",kind:"text",x:31,y:46,w:38,h:5,label:"What will it do?"},{id:"what",kind:"field",x:31,y:51,w:38,h:14,label:""},{id:"create",kind:"primary",x:51,y:70,w:18,h:8,label:"Create agent"}],done:[...je([{id:"new-face",kind:"face",x:1.5,y:49,w:17,h:7,label:"Invoice Chaser"}]),...Ee("Good morning")]},steps:[{screen:"home",target:"new-agent",caption:"In the sidebar, under your agents, click **New agent**."},{screen:"form",target:"name",caption:"Type a **Name**, up to 40 letters. This is what your team will call it.",set:{name:"Invoice Chaser"}},{screen:"form",target:"what",caption:"Under **What will it do?**, describe its one job in a sentence.",set:{what:"Chases unpaid invoices and tells me who replied."}},{screen:"form",target:"create",caption:"Click **Create agent**. A progress panel shows while it is built."},{screen:"done",target:"new-face",caption:"Your new agent appears in the sidebar. Click it to start a chat."}]},vo=s=>["Basics","Skills","Knowledge","Schedules","Integrations"].map((i,l)=>({id:`tab-${i.toLowerCase()}`,kind:i===s?"pill":"tab",x:25+l*13,y:18,w:12,h:6,label:i})),zd=()=>[...je(),...Ee("Your agent"),{id:"gear",kind:"button",x:88,y:7,w:7,h:8,label:"⚙"},{id:"menu-skills",kind:"row",x:70,y:17,w:25,h:7,appears:!0},{id:"composer",kind:"field",x:25,y:82,w:70,h:9,label:"Message your agent"}],oy={id:"teach-skill",title:"Teach your agent a skill",screens:{chat:zd(),settings:[...je(),...Ee("Agent settings"),...vo("Skills"),{id:"skill-1",kind:"card",x:25,y:40,w:22,h:18,label:"Weekly report"},{id:"skill-2",kind:"card",x:49,y:40,w:22,h:18,label:"Quote follow-up"},{id:"skill-3",kind:"card",x:73,y:40,w:22,h:18,appears:!0},{id:"add-skill",kind:"primary",x:80,y:28,w:15,h:7,label:"Add Skill"}],form:[...je(),...Ee("Agent settings"),...vo("Skills"),...Jr("Create a Skill",78),{id:"name-label",kind:"text",x:31,y:24,w:38,h:5,label:"Name"},{id:"name",kind:"field",x:31,y:29,w:38,h:8,label:""},{id:"desc-label",kind:"text",x:31,y:39,w:38,h:5,label:"Description"},{id:"desc",kind:"field",x:31,y:44,w:38,h:16,label:""},{id:"avail",kind:"pill",x:31,y:63,w:14,h:6,label:"Global"},{id:"avail-2",kind:"tab",x:46,y:63,w:20,h:6,label:"Specific Agents"},{id:"create",kind:"primary",x:51,y:75,w:18,h:8,label:"Create Skill"}]},steps:[{screen:"chat",target:"gear",caption:"Open a chat with the agent and click the gear, **Agent settings**, in the top bar."},{screen:"chat",target:"menu-skills",caption:"Choose **Skills and settings**.",set:{"menu-skills":"Skills and settings"}},{screen:"settings",target:"tab-skills",caption:"Open the **Skills** tab. It lists what this agent already knows how to do."},{screen:"settings",target:"add-skill",caption:"Click **Add Skill**."},{screen:"form",target:"name",caption:"Give the skill a short **Name**.",set:{name:"supplier-price-check"}},{screen:"form",target:"desc",caption:"In **Description**, say what it should do, the way you would brief a new starter.",set:{desc:"Compare a supplier quote with our price list and flag anything over 5% higher."}},{screen:"form",target:"avail",caption:"Pick who gets it: **Global** for every agent, or **Specific Agents**."},{screen:"form",target:"create",caption:"Click **Create Skill**. Your agent writes the full skill in the background."},{screen:"settings",target:"skill-3",caption:"The new skill joins the list. Your agent uses it whenever a task calls for it.",set:{"skill-3":"Supplier price check"}}]},sy={id:"connect-app",title:"Connect an app",screens:{home:[...je(),...Ee("Good morning")],apps:[...je(),...Ee("Apps"),{id:"search-apps",kind:"field",x:25,y:18,w:40,h:7,label:"Search apps…"},{id:"connected",kind:"text",x:25,y:29,w:30,h:5,label:"Connected"},{id:"c1",kind:"card",x:25,y:35,w:22,h:14,label:"Google Workspace"},{id:"c2",kind:"card",x:49,y:35,w:22,h:14,appears:!0},{id:"add",kind:"text",x:25,y:54,w:30,h:5,label:"Add an app"},{id:"a1",kind:"card",x:25,y:60,w:22,h:22,label:"HubSpot"},{id:"a1-connect",kind:"primary",x:27,y:72,w:12,h:6,label:"Connect"},{id:"a2",kind:"card",x:49,y:60,w:22,h:22,label:"Xero"},{id:"a3",kind:"card",x:73,y:60,w:22,h:22,label:"Notion"}],signin:[...je(),...Ee("Apps"),...Jr("Connect HubSpot",60),{id:"agent-label",kind:"text",x:31,y:34,w:38,h:5,label:"Connect for agent"},{id:"agent",kind:"field",x:31,y:39,w:38,h:8,label:"Your agent"},{id:"allow-text",kind:"text",x:31,y:50,w:38,h:6,label:"Sign in to HubSpot and allow access"},{id:"allow",kind:"primary",x:51,y:63,w:18,h:8,label:"Connect"}]},steps:[{screen:"home",target:"apps",caption:"Click **Connect apps** in the sidebar (or open **Settings** → **Apps**)."},{screen:"apps",target:"a1",caption:"Under **Add an app**, find the app. **Search apps…** filters the list."},{screen:"apps",target:"a1-connect",caption:"Click **Connect** on its card. If it says **Add**, add it first."},{screen:"signin",target:"agent",caption:"Choose the agent that should use it. Your own agent is selected first."},{screen:"signin",target:"allow",caption:"Sign in to the app, or enter the details it asks for, and approve."},{screen:"apps",target:"c2",caption:"The app now shows under **Connected**. **Manage** is where you disconnect it later.",set:{c2:"HubSpot · Connected",a1:"hide","a1-connect":"hide"}}]},iy={id:"recurring-job",title:"Turn on a recurring job",screens:{home:[...je(),...Ee("Good morning"),{id:"ask",kind:"field",x:25,y:18,w:70,h:9,label:"Ask your agent to do something…"},{id:"jobs",kind:"text",x:25,y:33,w:30,h:5,label:"Recurring jobs"},{id:"job-1",kind:"card",x:25,y:39,w:70,h:12,label:"Morning briefing"},{id:"turn-on",kind:"primary",x:81,y:42,w:12,h:6,label:"Turn on"},{id:"job-2",kind:"card",x:25,y:53,w:70,h:12,label:"Weekly review"}],on:[...je(),...Ee("Good morning"),{id:"ask",kind:"field",x:25,y:18,w:70,h:9,label:"Ask your agent to do something…"},{id:"jobs",kind:"text",x:25,y:33,w:30,h:5,label:"Recurring jobs"},{id:"job-1",kind:"card",x:25,y:39,w:70,h:12,label:"Morning briefing · Next: Tomorrow at 7:30 AM"},{id:"change",kind:"button",x:72,y:42,w:10,h:6,label:"Change"},{id:"pause",kind:"button",x:83,y:42,w:10,h:6,label:"Pause"},{id:"add-job",kind:"button",x:83,y:32,w:12,h:6,label:"Add job"}],change:[...je(),...Ee("Good morning"),...Jr("Morning briefing",60),{id:"time-label",kind:"text",x:31,y:34,w:38,h:5,label:"Time"},{id:"time",kind:"field",x:31,y:39,w:38,h:8,label:"07:30"},{id:"where-label",kind:"text",x:31,y:49,w:38,h:5,label:"Where"},{id:"where",kind:"field",x:31,y:54,w:38,h:8,label:"Here (Home)"},{id:"save",kind:"primary",x:55,y:67,w:14,h:8,label:"Save"}]},steps:[{screen:"home",target:"job-1",caption:"On **Home**, find **Recurring jobs**. Each ready-made job says what it does."},{screen:"home",target:"turn-on",caption:"Click **Turn on**. It starts right away at 07:30, with the result on Home."},{screen:"on",target:"change",caption:"To move it, click **Change** on the job."},{screen:"change",target:"time",caption:"Pick a **Time**.",set:{time:"08:15"}},{screen:"change",target:"where",caption:"Pick **Where** the result should arrive. **Here (Home)** keeps it with your agent."},{screen:"change",target:"save",caption:"Click **Save**. The days it runs stay the same."},{screen:"on",target:"pause",caption:"**Pause** stops a job until you **Resume** it. Nothing is lost.",set:{"job-1":"Morning briefing · Next: Tomorrow at 8:15 AM"}}]},ly={id:"invite-teammate",title:"Invite a teammate",screens:{home:[...je(),...Ee("Good morning"),{id:"menu",kind:"dialog",x:2,y:52,w:24,h:34,appears:!0},{id:"menu-team",kind:"row",x:3,y:56,w:22,h:7,appears:!0},{id:"menu-settings",kind:"row",x:3,y:64,w:22,h:7,appears:!0},{id:"menu-help",kind:"row",x:3,y:72,w:22,h:7,appears:!0}],team:[...je(),...Ee("Team"),{id:"count",kind:"text",x:25,y:17,w:30,h:5,label:"3 people"},{id:"invite",kind:"primary",x:83,y:8,w:12,h:7,label:"Invite"},{id:"p1",kind:"card",x:25,y:26,w:70,h:10,label:"You · Owner"},{id:"p2",kind:"card",x:25,y:38,w:70,h:10,label:"Sam · Engineer · Joined"},{id:"p3",kind:"card",x:25,y:50,w:70,h:10,appears:!0}],form:[...je(),...Ee("Team"),...Jr("Invite a teammate",72),{id:"email",kind:"field",x:31,y:28,w:38,h:8,label:"name@company.com"},{id:"role-label",kind:"text",x:31,y:39,w:38,h:5,label:"Role"},{id:"role",kind:"field",x:31,y:44,w:38,h:8,label:"Team member"},{id:"pages-label",kind:"text",x:31,y:55,w:38,h:5,label:"Pages they see"},{id:"pages",kind:"pill",x:31,y:60,w:9,h:6,label:"Home"},{id:"pages-2",kind:"pill",x:41,y:60,w:9,h:6,label:"Team"},{id:"send",kind:"primary",x:53,y:72,w:16,h:8,label:"Send invite"}]},steps:[{screen:"home",target:"account",caption:"Click your name at the bottom left to open the account menu."},{screen:"home",target:"menu-team",caption:"Choose **Invite your team**.",set:{menu:"","menu-team":"Invite your team","menu-settings":"Settings","menu-help":"Help"}},{screen:"team",target:"invite",caption:"On the Team page, click **Invite**."},{screen:"form",target:"email",caption:"Type their work email.",set:{email:"alex@yourcompany.com"}},{screen:"form",target:"role",caption:"Pick a **Role**. **Engineer** or **Manager** can change agents; other roles chat and read."},{screen:"form",target:"pages",caption:"Under **Pages they see**, turn **Home** or **Team** on or off."},{screen:"form",target:"send",caption:"Click **Send invite**. Their link works for 7 days."},{screen:"team",target:"p3",caption:"They show as **Invited** until they join.",set:{p3:"alex@yourcompany.com · Team member · Invited"}}]},uy={id:"approve-work",title:"Approve your agent’s work",screens:{home:[...je(),...Ee("Good morning"),{id:"ask",kind:"field",x:25,y:18,w:70,h:9,label:"Ask your agent to do something…"},{id:"needs",kind:"text",x:25,y:31,w:30,h:5,label:"Needs you"},{id:"item",kind:"card",x:25,y:37,w:70,h:20,label:"Reply to Dana about the quote"},{id:"approve",kind:"primary",x:27,y:48,w:12,h:6,label:"Approve"},{id:"changes",kind:"button",x:40,y:48,w:18,h:6,label:"Ask for changes"},{id:"note",kind:"field",x:27,y:59,w:50,h:8,appears:!0},{id:"send",kind:"primary",x:79,y:59,w:10,h:8,appears:!0},{id:"state",kind:"pill",x:80,y:40,w:12,h:6,appears:!0}]},steps:[{screen:"home",target:"item",caption:"When something waits for you, **Needs you** appears on **Home** with a preview."},{screen:"home",target:"changes",caption:"Not right yet? Click **Ask for changes**."},{screen:"home",target:"note",caption:"Write what to change, then click **Send**. The item says **Sent back** and goes back to your agent.",set:{note:"Shorter, and use our price list.",send:"Send"}},{screen:"home",target:"approve",caption:"Already right? Click **Approve** instead.",set:{note:"hide",send:"hide"}},{screen:"home",target:"state",caption:"The item says **Approved** and your agent carries on.",set:{state:"Approved",approve:"hide",changes:"hide"}}]},cy={id:"add-knowledge",title:"Give your agent a document",screens:{chat:zd(),knowledge:[...je(),...Ee("Agent settings"),...vo("Knowledge"),{id:"add-context",kind:"primary",x:25,y:30,w:70,h:8,label:"Add Context"},{id:"menu",kind:"dialog",x:25,y:40,w:24,h:29,appears:!0},{id:"upload-file",kind:"row",x:26,y:42,w:22,h:7,appears:!0},{id:"upload-folder",kind:"row",x:26,y:50,w:22,h:7,appears:!0},{id:"create-md",kind:"row",x:26,y:58,w:22,h:7,appears:!0}],listed:[...je(),...Ee("Agent settings"),...vo("Knowledge"),{id:"file",kind:"card",x:25,y:30,w:40,h:10,label:"price-list.csv"},{id:"add",kind:"primary",x:55,y:43,w:10,h:7,label:"Add"}]},steps:[{screen:"chat",target:"gear",caption:"Open a chat with the agent and click the gear, **Agent settings**, in the top bar."},{screen:"chat",target:"menu-skills",caption:"Choose **Skills and settings**.",set:{"menu-skills":"Skills and settings"}},{screen:"knowledge",target:"tab-knowledge",caption:"Open the **Knowledge** tab. Everyone who uses this agent can draw on it."},{screen:"knowledge",target:"add-context",caption:"Click **Add Context**. Once the agent has files it reads **Add**."},{screen:"knowledge",target:"upload-file",caption:"Choose **Upload file** or **Upload folder**, or **Create markdown** to type a note.",set:{menu:"","upload-file":"Upload file","upload-folder":"Upload folder","create-md":"Create markdown"}},{screen:"listed",target:"file",caption:"The file joins the list. Your agent looks in it when a question needs it."}]},dy=()=>[{id:"menu",kind:"dialog",x:2,y:38,w:24,h:48,appears:!0},{id:"menu-agent",kind:"face",x:3,y:41,w:22,h:7,appears:!0},{id:"menu-status",kind:"text",x:9.5,y:48,w:15,h:4,appears:!0},{id:"menu-team",kind:"row",x:3,y:57,w:22,h:7,appears:!0},{id:"menu-settings",kind:"row",x:3,y:65,w:22,h:7,appears:!0},{id:"menu-help",kind:"row",x:3,y:73,w:22,h:7,appears:!0}],hy={menu:"","menu-agent":"Your agent","menu-status":"Running","menu-team":"Invite your team","menu-settings":"Settings","menu-help":"Help"},id=s=>[...je(),{id:"page",kind:"panel",x:20,y:0,w:80,h:100},{id:"nav-title",kind:"text",x:22.5,y:5,w:14,h:5,label:"Settings"},...[["Account",12],["Notifications",19],["Apps",35],["Usage",42],["Permissions",49],["Branding",56]].map(([i,l])=>({id:`nav-${i.toLowerCase()}`,kind:i===s?"pill":"row",x:21.5,y:l,w:16,h:6,label:i})),{id:"nav-workspace",kind:"text",x:22.5,y:29,w:14,h:5,label:"Workspace"},{id:"page-title",kind:"heading",x:41,y:6,w:40,h:8,label:s}],py={id:"choose-who-uses-agent",title:"Choose who can use an agent",screens:{home:[...je(),...Ee("Good morning"),...dy()],settings:id("Account"),permissions:[...id("Permissions"),{id:"search",kind:"field",x:41,y:18,w:22,h:7,label:"Search agents…"},{id:"agent-1",kind:"row",x:41,y:28,w:22,h:7,label:"Your agent · everyone"},{id:"agent-2",kind:"row",x:41,y:36,w:22,h:7,label:"Payroll · everyone"},{id:"allow-all",kind:"button",x:66,y:18,w:13,h:7,label:"Allow All"},{id:"restrict-all",kind:"button",x:80,y:18,w:15,h:7,label:"Restrict All"},{id:"p1",kind:"card",x:66,y:28,w:29,h:9,label:"Sam"},{id:"p1-on",kind:"pill",x:87,y:29.5,w:6,h:6,label:"On"},{id:"p2",kind:"card",x:66,y:39,w:29,h:9,label:"Alex"},{id:"p2-on",kind:"pill",x:87,y:40.5,w:6,h:6,label:"On"},{id:"p2-off",kind:"tab",x:87,y:40.5,w:6,h:6,appears:!0},{id:"p3",kind:"card",x:66,y:50,w:29,h:9,label:"Jordan"},{id:"p3-on",kind:"pill",x:87,y:51.5,w:6,h:6,label:"On"}]},steps:[{screen:"home",target:"menu-settings",caption:"Click your name at the bottom left, then **Settings**.",set:hy},{screen:"settings",target:"nav-permissions",caption:"Click **Permissions**. Only the Owner side sees it."},{screen:"permissions",target:"agent-2",caption:"Pick the agent on the left. **Search agents…** narrows the list."},{screen:"permissions",target:"p2-off",caption:"On the right, switch off each person who should not use it.",set:{"p2-on":"hide","p2-off":"Off"}},{screen:"permissions",target:"allow-all",caption:"**Allow All** and **Restrict All** change everyone at once."},{screen:"permissions",target:"agent-2",caption:"The agent shows how many may use it. A change takes up to a minute.",set:{"agent-2":"Payroll · 2/3"}}]},fy={id:"switch-model",title:"Pick the model for a chat",screens:{chat:[...je(),...Ee("Your agent"),{id:"composer",kind:"field",x:25,y:76,w:70,h:9,label:"Message your agent"},{id:"model",kind:"button",x:26,y:87,w:17,h:6,label:"Everyday tasks"},{id:"menu",kind:"dialog",x:25,y:44,w:34,h:30,appears:!0},{id:"menu-label",kind:"text",x:27,y:47,w:28,h:5,appears:!0},{id:"fast",kind:"row",x:26,y:53,w:32,h:8,appears:!0},{id:"deep",kind:"row",x:26,y:62,w:32,h:8,appears:!0}]},steps:[{screen:"chat",target:"model",caption:"Under the message box, the chat’s model shows, for example **Everyday tasks**."},{screen:"chat",target:"model",caption:"Click it to see the choices **For this chat**.",set:{menu:"","menu-label":"For this chat",fast:"Everyday tasks",deep:"Complex tasks"}},{screen:"chat",target:"fast",caption:"**Everyday tasks** is quick and light: sorting email, short replies, lookups."},{screen:"chat",target:"deep",caption:"**Complex tasks** thinks deeper: planning, analysis, long writing. Pick it."},{screen:"chat",target:"model",caption:"Your pick is for this chat, from your next message. Your next new chat starts on it.",set:{model:"Complex tasks",menu:"hide","menu-label":"hide",fast:"hide",deep:"hide"}}]},my=Object.fromEntries([ay,oy,sy,iy,ly,uy,cy,py,fy].map(s=>[s.id,s]));function Wd({to:s,className:i="learn-link",children:l}){const[d,h]=s.split("#"),f=`${d}${h?`#${h}`:""}`;return Fg(d)?u.jsx(Le,{to:`${jo}/${f}`,className:i,children:l}):u.jsxs("a",{href:`${Nd}/${f}`,target:"_blank",rel:"noreferrer",title:zm,className:Nt(i,"learn-link-out"),children:[l,u.jsx(Sd,{"aria-hidden":"true",className:"learn-link-icon"})]})}function gy({href:s,children:i}){if(s.startsWith("learn:"))return u.jsx(Wd,{to:s.slice(6),children:i});if(s.startsWith("app:")){const l=s.slice(4);return/^\/(?![/\\])/.test(l)?u.jsx(Um,{to:l,children:i}):u.jsx(u.Fragment,{children:i})}return s.startsWith("#")?u.jsx(Le,{to:s,className:"learn-link",children:i}):/^(https:\/\/|mailto:)/.test(s)?u.jsxs("a",{href:s,target:"_blank",rel:"noreferrer",className:"learn-link learn-link-out",children:[i,s.startsWith("https://")&&u.jsx(Sd,{"aria-hidden":"true",className:"learn-link-icon"})]}):u.jsx(u.Fragment,{children:i})}function yy({id:s,label:i}){const l=Di.find(d=>d.id===s);return l?u.jsx(Le,{to:`${jo}/glossary#${s}`,className:"learn-term",title:l.short,children:i}):u.jsx(u.Fragment,{children:i})}function ot({nodes:s}){return u.jsx(u.Fragment,{children:s.map((i,l)=>{switch(i.t){case"text":return u.jsx(P.Fragment,{children:i.v},l);case"strong":return u.jsx("strong",{children:u.jsx(ot,{nodes:i.c})},l);case"em":return u.jsx("em",{children:u.jsx(ot,{nodes:i.c})},l);case"code":return u.jsx("code",{children:i.v},l);case"link":return u.jsx(gy,{href:i.href,children:u.jsx(ot,{nodes:i.c})},l);case"term":return u.jsx(yy,{id:i.id,label:i.label},l);default:return null}})})}const vy={note:{label:"Note",icon:wm},tip:{label:"Tip",icon:Sm},warning:{label:"Good to know",icon:Im},key:{label:"In one line",icon:km},example:{label:"Example",icon:Ri},staff:{label:"Staff only",icon:Li}};function wy({body:s}){const i=Co(s).blocks.find(l=>l.t==="list");return!i||i.t!=="list"?null:u.jsx("div",{className:"learn-cards",children:i.items.map((l,d)=>{const h=l[0],f=h&&h.t==="p"?h.c:[],w=f.find(b=>b.t==="link"),j=f.filter(b=>b!==w),S=u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"learn-card-title",children:w&&w.t==="link"?u.jsx(ot,{nodes:w.c}):null}),u.jsx("span",{className:"learn-card-text",children:u.jsx(ot,{nodes:j})})]});return w&&w.t==="link"&&w.href.startsWith("learn:")?u.jsx(Wd,{to:w.href.slice(6),className:"learn-card",children:S},d):u.jsx("div",{className:"learn-card",children:S},d)})})}function ky({body:s}){const i=Co(s).blocks.find(l=>l.t==="list");return!i||i.t!=="list"?null:u.jsx("ol",{className:"learn-steps",children:i.items.map((l,d)=>u.jsxs("li",{children:[u.jsx("span",{className:"learn-step-n","aria-hidden":"true",children:d+1}),u.jsx("div",{className:"learn-step-body",children:u.jsx(qr,{blocks:l})})]},d))})}function xy({name:s,arg:i,body:l}){if(s==="cards")return u.jsx(wy,{body:l});if(s==="steps")return u.jsx(ky,{body:l});if(s==="diagram"){const d=ey[i];return d?u.jsxs("figure",{className:"learn-figure",children:[u.jsx(d,{}),l.trim()&&u.jsx("figcaption",{children:l.trim()})]}):null}if(s==="walkthrough"){const d=my[i];return d?u.jsx(ry,{script:d}):null}return null}function qr({blocks:s}){return u.jsx(u.Fragment,{children:s.map((i,l)=>{switch(i.t){case"heading":{const d=`h${i.level}`;return u.jsx(d,{id:i.id,"data-learn-heading":i.level<=3?"":void 0,children:u.jsx(ot,{nodes:i.c})},l)}case"p":return u.jsx("p",{children:u.jsx(ot,{nodes:i.c})},l);case"list":{const d=i.ordered?"ol":"ul";return u.jsx(d,{children:i.items.map((h,f)=>u.jsx("li",{children:h.length===1&&h[0].t==="p"?u.jsx(ot,{nodes:h[0].c}):u.jsx(qr,{blocks:h})},f))},l)}case"table":return u.jsx("div",{className:"learn-table-wrap",children:u.jsxs("table",{children:[u.jsx("thead",{children:u.jsx("tr",{children:i.head.map((d,h)=>u.jsx("th",{scope:"col",children:u.jsx(ot,{nodes:d})},h))})}),u.jsx("tbody",{children:i.rows.map((d,h)=>u.jsx("tr",{children:d.map((f,w)=>u.jsx("td",{children:u.jsx(ot,{nodes:f})},w))},h))})]})},l);case"code":return u.jsx("pre",{children:u.jsx("code",{children:i.v})},l);case"quote":return u.jsx("blockquote",{children:u.jsx(qr,{blocks:i.c})},l);case"qa":return u.jsxs("div",{className:"learn-qa",children:[u.jsx("p",{className:"learn-qa-q",children:u.jsx(ot,{nodes:i.q})}),u.jsx("p",{className:"learn-qa-a",children:u.jsx(ot,{nodes:i.a})})]},l);case"hr":return u.jsx("hr",{},l);case"callout":{if(i.kind==="staff"&&So!=="staff")return null;const{label:d,icon:h}=vy[i.kind];return u.jsxs("aside",{className:Nt("learn-callout",`learn-callout-${i.kind}`),children:[u.jsx(h,{"aria-hidden":"true",className:"learn-callout-icon"}),u.jsxs("div",{children:[u.jsx("p",{className:"learn-callout-title",children:i.title||d}),u.jsx(qr,{blocks:i.c})]})]},l)}case"component":return u.jsx(xy,{name:i.name,arg:i.arg,body:i.body},l);default:return null}})})}const Sy=[{id:"start",label:"Start here",icon:hm,blurb:"What this is, in plain words.",pages:["what-is-agent-hatchers","key-ideas","what-is-hermes","open-source","why-agent-hatchers"]},{id:"use",label:"Using the dashboard",icon:Td,blurb:"Step by step, with walkthroughs.",pages:["dashboard-tour","create-an-agent","teach-a-skill","knowledge-and-memory","recurring-jobs","connect-an-app","approvals","team-and-roles","usage-and-plan","guides"]},{id:"ai",label:"AI models",icon:Tn,blurb:"How the AI works and what it costs.",pages:["how-ai-models-work","openrouter-and-models","ai-usage-and-limits","ai-and-your-data"]},{id:"connect",label:"Connections",icon:Zr,blurb:"Apps, databases and your own systems.",pages:["how-connections-work","app-catalog","databases-and-custom-systems","slack-and-teams"]},{id:"security",label:"Security",icon:_d,blurb:"Where your data is and who can reach it.",pages:["security-overview","your-own-box","private-network","storage","access-and-roles","safeguards","support-access","backups-and-deletion"]},{id:"technical",label:"Technical",icon:Cd,blurb:"For the engineer: how it is built.",pages:["architecture","life-of-a-request","inside-a-box","hosting-and-updates","data-map"]},...Wm,{id:"reference",label:"Reference",icon:Ri,blurb:"Words, questions and sources.",pages:["glossary","faq","whats-new","references"]}],Eo=Sy.map(s=>({...s,pages:s.pages.filter(i=>Ze[i])})).filter(s=>s.pages.length>0),go=Eo.flatMap(s=>s.pages),jy=s=>Eo.find(i=>i.pages.includes(s));function by(s){const i=go.indexOf(s);return i<0?{}:{prev:go[i-1],next:go[i+1]}}const fe={title:"Learn",tagline:Rm,search:"Search Learn",noResults:"Nothing matches. Try another word, or ask Hatchy.",onThisPage:"On this page",updated:"Last checked",missingTitle:"Page not found",missing:"That page is not here. It may have moved.",backHome:"Back to Learn",guides:"How-to guides",guidesStaff:"Open the customer how-to guides",staffTag:"Staff",menu:"Menu",closeMenu:"Close the menu",clear:"Clear search",results:"Search results",previous:"Previous",next:"Next"},Cy={Basics:"ok",Everyday:"accent",Technical:"warn",Staff:"muted"},hn=s=>`${jo}/${s}`;function Ey(s){const i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);if(!i)return s;const l=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][Number(i[2])-1];return`${Number(i[3])} ${l} ${i[1]}`}function _y({level:s}){return s?u.jsx("span",{className:Nt("learn-level",`learn-tone-${Cy[s]??"plain"}`),children:s}):null}function Bi(){const[s,i]=P.useState(""),l=P.useMemo(()=>[...go.map(h=>Ze[h]).filter(Boolean),...Ni],[]),d=P.useMemo(()=>Hg(s,l),[s,l]);return{query:s,setQuery:i,hits:d}}function $i({query:s,setQuery:i,inputRef:l,hint:d}){return u.jsxs("label",{className:"learn-search",children:[u.jsx(Nm,{"aria-hidden":"true"}),u.jsx("input",{ref:l,type:"search",value:s,onChange:h=>i(h.target.value),onKeyDown:h=>{h.key==="Escape"&&s&&(h.stopPropagation(),i(""))},placeholder:fe.search,"aria-label":fe.search}),s?u.jsx("button",{type:"button",onClick:h=>{var f,w;(w=(f=h.currentTarget.closest("label"))==null?void 0:f.querySelector("input"))==null||w.focus(),i("")},"aria-label":fe.clear,children:u.jsx(Ad,{"aria-hidden":"true"})}):d&&u.jsx("kbd",{"aria-hidden":"true",title:"Press / to search",children:"/"})]})}function Yi({hits:s,onPick:i}){return u.jsxs("ul",{className:"learn-hits","aria-label":fe.results,children:[s.length===0&&u.jsx("li",{className:"learn-hits-none",children:fe.noResults}),s.map(l=>u.jsx("li",{children:u.jsxs(Le,{to:hn(l.doc.slug),onClick:i,children:[u.jsx("span",{className:"learn-hit-title",children:l.doc.title}),u.jsx("span",{className:"learn-hit-text",children:l.snippet})]})},l.doc.slug))]})}function Dd({current:s,onPick:i}){const l=s.startsWith("guides/");return u.jsx("nav",{"aria-label":"Learn sections",children:Eo.map(d=>u.jsxs("div",{className:"learn-nav-group",children:[u.jsxs("p",{className:"learn-nav-head",children:[u.jsx(d.icon,{"aria-hidden":"true"}),d.label,d.staff&&u.jsx(Li,{"aria-label":"Staff only",className:"learn-nav-lock"})]}),u.jsx("ul",{children:d.pages.map(h=>{const f=h===s||h==="guides"&&l;return u.jsx("li",{children:u.jsx(Le,{to:hn(h),"aria-current":f?"page":void 0,onClick:i,children:Ze[h].title})},h)})})]},d.id))})}function Ty({current:s}){const{query:i,setQuery:l,hits:d}=Bi(),h=P.useRef(null);return P.useEffect(()=>{const f=w=>{const j=w.target,S=j&&(/^(INPUT|TEXTAREA|SELECT)$/.test(j.tagName)||j.isContentEditable);w.key!=="/"||S||w.metaKey||w.ctrlKey||w.altKey||h.current&&h.current.offsetParent!==null&&(w.preventDefault(),h.current.focus())};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[]),u.jsxs("aside",{className:"learn-side-wrap","aria-label":fe.title,children:[u.jsxs(Le,{to:bo,className:"learn-side-title",children:[fe.title,So==="staff"]}),u.jsx($i,{query:i,setQuery:l,inputRef:h,hint:!0}),i?u.jsx(Yi,{hits:d,onPick:()=>{var f;l(""),(f=h.current)==null||f.focus()}}):u.jsx(Dd,{current:s})]})}function Ay({current:s,label:i}){const[l,d]=P.useState(!1),{query:h,setQuery:f,hits:w}=Bi(),j=P.useRef(null),S=()=>{var b;d(!1),(b=j.current)==null||b.focus()};return P.useEffect(()=>{var b,A;(b=document.activeElement)!=null&&b.closest("#learn-menu-panel")&&((A=j.current)==null||A.focus()),d(!1),f("")},[s,f]),u.jsxs("div",{className:"learn-menu","data-open":l||void 0,onKeyDown:b=>b.key==="Escape"&&l&&S(),children:[u.jsxs("div",{className:"learn-menu-bar",children:[u.jsxs("button",{ref:j,type:"button",className:"learn-menu-button","aria-expanded":l,"aria-controls":"learn-menu-panel",onClick:()=>d(!l),children:[l?u.jsx(Ad,{"aria-hidden":"true"}):u.jsx(jm,{"aria-hidden":"true"}),u.jsx("span",{children:l?fe.closeMenu:fe.menu})]}),u.jsxs(Le,{to:bo,className:"learn-menu-here",children:[u.jsx("strong",{children:fe.title}),i&&u.jsxs(u.Fragment,{children:[u.jsx(ko,{"aria-hidden":"true"}),u.jsx("span",{children:i})]})]})]}),l&&u.jsxs("div",{id:"learn-menu-panel",className:"learn-menu-panel",children:[u.jsx($i,{query:h,setQuery:f}),h?u.jsx(Yi,{hits:w,onPick:S}):u.jsx(Dd,{current:s,onPick:S})]})]})}function Ny(s){const[i,l]=P.useState("");return P.useEffect(()=>{if(l(""),typeof IntersectionObserver>"u")return;const d=new IntersectionObserver(h=>{const f=h.filter(w=>w.isIntersecting).sort((w,j)=>w.boundingClientRect.top-j.boundingClientRect.top)[0];f&&l(f.target.id)},{rootMargin:"-10% 0px -70% 0px"});return document.querySelectorAll("[data-learn-heading]").forEach(h=>d.observe(h)),()=>d.disconnect()},[s]),i}function Fd({doc:s,active:i}){return u.jsx("ul",{children:s.toc.map(l=>u.jsx("li",{className:l.level===3?"learn-toc-sub":void 0,children:u.jsx(Le,{to:`#${l.id}`,"aria-current":i===l.id?"location":void 0,children:l.text})},l.id))})}function Py({doc:s}){const i=Ny(s.slug);return u.jsxs("nav",{className:"learn-toc","aria-label":fe.onThisPage,children:[u.jsx("p",{children:fe.onThisPage}),u.jsx(Fd,{doc:s,active:i})]})}function Iy({doc:s}){return u.jsxs("details",{className:"learn-toc-inline",children:[u.jsxs("summary",{children:[fe.onThisPage,u.jsx(lm,{"aria-hidden":"true"})]}),u.jsx(Fd,{doc:s})]})}function Oy(){return Ni.length===0?u.jsxs("a",{className:"learn-card learn-card-wide",href:Nd+"/guides",target:"_blank",rel:"noreferrer",children:[u.jsxs("span",{className:"learn-card-title",children:[fe.guidesStaff," ",u.jsx(fm,{"aria-hidden":"true"})]}),u.jsx("span",{className:"learn-card-text",children:"The step-by-step guides are the Dashboard’s help files. They open in the dashboard, exactly as customers see them, so there is one copy to keep right."})]}):u.jsx("div",{className:"learn-cards",children:Ni.map(s=>u.jsxs(Le,{to:hn(s.slug),className:"learn-card",children:[u.jsx("span",{className:"learn-card-title",children:s.title}),u.jsx("span",{className:"learn-card-text",children:s.summary})]},s.slug))})}function My(){const{query:s,setQuery:i,hits:l}=Bi(),d=[{slug:"what-is-agent-hatchers",label:"New here",text:"What it is, in plain words. No background needed."},{slug:"dashboard-tour",label:"Using it",text:"Create an agent, teach it a skill, connect your apps."},{slug:"security-overview",label:"Checking it",text:"Where your data lives and who can reach it."},{slug:"architecture",label:"Building on it",text:"For engineers: servers, networks, models, updates."}].filter(h=>Ze[h.slug]);return u.jsxs("article",{className:"learn-article learn-landing",children:[u.jsxs("header",{className:"learn-hero",children:[u.jsx("p",{className:"learn-eyebrow",children:"Agent Hatchers"}),u.jsx("h1",{children:fe.title}),u.jsx("p",{className:"learn-lede",children:fe.tagline}),u.jsxs("div",{className:"learn-hero-search",children:[u.jsx($i,{query:s,setQuery:i}),s&&u.jsx(Yi,{hits:l,onPick:()=>i("")})]})]}),u.jsx("div",{className:"learn-paths",children:d.map((h,f)=>u.jsxs(Le,{to:hn(h.slug),className:"learn-path",children:[u.jsx("span",{className:"learn-path-n",children:f+1}),u.jsx("span",{className:"learn-card-title",children:h.label}),u.jsx("span",{className:"learn-card-text",children:h.text}),u.jsxs("span",{className:"learn-path-go",children:[Ze[h.slug].title," ",u.jsx(xd,{"aria-hidden":"true"})]})]},h.slug))}),u.jsx("div",{className:"learn-tiles",children:Eo.map(h=>u.jsxs("section",{className:"learn-tile",children:[u.jsxs("h2",{children:[u.jsx("span",{className:"learn-tile-icon",children:u.jsx(h.icon,{"aria-hidden":"true"})}),h.label,h.staff&&u.jsx("span",{className:"learn-team-tag",children:fe.staffTag})]}),u.jsx("p",{className:"learn-tile-blurb",children:h.blurb}),u.jsx("ul",{children:h.pages.map(f=>u.jsx("li",{children:u.jsxs(Le,{to:hn(f),children:[Ze[f].title,u.jsx(ko,{"aria-hidden":"true"})]})},f))})]},h.id))})]})}function Ry(){return u.jsxs("article",{className:"learn-article",children:[u.jsx("h1",{children:fe.missingTitle}),u.jsx("p",{className:"learn-lede",children:fe.missing}),u.jsx("p",{children:u.jsx(Le,{to:bo,className:"learn-link",children:fe.backHome})})]})}function Ly({doc:s,hasToc:i}){const l=s.guide?void 0:jy(s.slug),d=s.guide?{}:by(s.slug),{prev:h,next:f}=d;return u.jsxs("article",{className:"learn-article",children:[u.jsxs("p",{className:"learn-crumbs",children:[u.jsx(Le,{to:bo,children:fe.title}),u.jsx(ko,{"aria-hidden":"true"}),s.guide?u.jsx(Le,{to:hn("guides"),children:fe.guides}):u.jsx("span",{children:l==null?void 0:l.label})]}),u.jsx("h1",{children:s.title}),!s.guide&&s.summary&&u.jsx("p",{className:"learn-lede",children:s.summary}),u.jsxs("p",{className:"learn-meta",children:[u.jsx(_y,{level:l!=null&&l.staff?"Staff":s.level}),u.jsxs("span",{children:[u.jsx(cm,{"aria-hidden":"true"})," ",s.time]}),s.updated&&u.jsxs("span",{children:[fe.updated," ",Ey(s.updated)]})]}),i&&u.jsx(Iy,{doc:s}),u.jsxs("div",{className:"learn-prose",children:[u.jsx(qr,{blocks:s.doc.blocks}),s.slug==="glossary"&&u.jsx(Ug,{}),s.slug==="guides"&&u.jsx(Oy,{})]}),(h||f)&&u.jsxs("nav",{className:"learn-pager","aria-label":"More pages",children:[h?u.jsxs(Le,{to:hn(h),children:[u.jsxs("span",{children:[u.jsx(am,{"aria-hidden":"true"})," ",fe.previous]}),Ze[h].title]}):u.jsx("span",{}),f?u.jsxs(Le,{to:hn(f),className:"learn-pager-next",children:[u.jsxs("span",{children:[fe.next," ",u.jsx(xd,{"aria-hidden":"true"})]}),Ze[f].title]}):u.jsx("span",{})]})]})}function Ei(){const{slug:s="",topic:i}=_f(),{hash:l,key:d}=Xr(),h=i?`guides/${i}`:s,f=i?Hi[i]:Ze[s],w=P.useRef(null),j=h!==""&&!!f&&f.toc.length>1;return P.useEffect(()=>{document.title=`${f?`${f.title} · `:""}Learn · Agent Hatchers`},[f]),P.useEffect(()=>{var b,A,C;if(l){let O=l.slice(1);try{O=decodeURIComponent(O)}catch{}(A=(b=document.getElementById(O))==null?void 0:b.scrollIntoView)==null||A.call(b,{block:"start"});return}let S=w.current;for(;S&&!(S.scrollHeight>S.clientHeight&&/auto|scroll/.test(getComputedStyle(S).overflowY));)S=S.parentElement;S?S.scrollTop=0:(C=window.scrollTo)==null||C.call(window,0,0)},[h,l,d]),u.jsx(Hm,{children:u.jsxs("div",{className:"learn-box",ref:w,children:[u.jsx(Ay,{current:h,label:(f==null?void 0:f.title)??""}),u.jsxs("div",{className:Nt("learn",!j&&"learn-wide"),"data-edition":So,children:[u.jsx(Ty,{current:h}),u.jsx("div",{className:"learn-main",children:h===""?u.jsx(My,{}):f?u.jsx(Ly,{doc:f,hasToc:j}):u.jsx(Ry,{})}),j&&f?u.jsx(Py,{doc:f}):null]})]})})}const zy="/learn/".replace(/\/$/,"");Kp.createRoot(document.getElementById("root")).render(u.jsx(P.StrictMode,{children:u.jsx(Gf,{basename:zy,children:u.jsxs(Bf,{children:[u.jsx(po,{path:"/",element:u.jsx(Ei,{})}),u.jsx(po,{path:"/:slug",element:u.jsx(Ei,{})}),u.jsx(po,{path:"*",element:u.jsx(Ei,{})})]})})}));
