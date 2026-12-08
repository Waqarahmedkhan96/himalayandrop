// The site's code uses /images/... paths everywhere and works on them as strings
// (e.g. swapping /images/pack- for /images/thumbs/pack-). Those strings stay exactly as they are;
// only when a path reaches the page (an attribute or a style) is it pointed at the theme's asset.
import { hdImg } from './hd-env';

const has = (v) => typeof v === 'string' && v.includes('/images/');
const fix = (v) => (has(v) ? hdImg(v) : v);
const URL_ATTRS = new Set(['src', 'srcset', 'poster', 'href', 'xlink:href', 'data-src', 'content']);

const setAttribute = Element.prototype.setAttribute;
Element.prototype.setAttribute = function (name, value) {
  return setAttribute.call(this, name, URL_ATTRS.has(String(name).toLowerCase()) ? fix(value) : value);
};
const setAttributeNS = Element.prototype.setAttributeNS;
Element.prototype.setAttributeNS = function (ns, name, value) {
  return setAttributeNS.call(this, ns, name, URL_ATTRS.has(String(name).toLowerCase()) ? fix(value) : value);
};

function wrapSetter(proto, prop) {
  const d = proto && Object.getOwnPropertyDescriptor(proto, prop);
  if (!d || !d.set) return;
  Object.defineProperty(proto, prop, { ...d, set(v) { d.set.call(this, fix(v)); } });
}
for (const [C, props] of [
  [window.HTMLImageElement, ['src', 'srcset']],
  [window.HTMLSourceElement, ['src', 'srcset']],
  [window.HTMLMediaElement, ['src']],
  [window.HTMLVideoElement, ['poster']],
  [window.HTMLLinkElement, ['href']],
  [window.HTMLAnchorElement, ['href']],
]) for (const p of props) wrapSetter(C && C.prototype, p);

// Inline styles (background images, masks, CSS variables holding url()).
const STYLE_PROPS = ['background', 'backgroundImage', 'maskImage', 'webkitMaskImage', 'mask', 'webkitMask', 'listStyleImage', 'borderImage', 'borderImageSource', 'content', 'cssText'];
for (const S of [CSSStyleDeclaration.prototype, window.CSS2Properties && window.CSS2Properties.prototype]) {
  if (!S) continue;
  if (Object.prototype.hasOwnProperty.call(S, 'setProperty')) {
    const setProperty = S.setProperty;
    S.setProperty = function (name, value, prio) { return setProperty.call(this, name, fix(value), prio); };
  }
  for (const p of STYLE_PROPS) wrapSetter(S, p);
}
