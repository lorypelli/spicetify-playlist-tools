// NAME: Playlist Tools
// AUTHOR: lorypelli
// DESCRIPTION: Make the + button save songs to the top of a playlist you choose.
(function(){let e=`addToTop:settings`,t={button:!0,duplicates:!0,inPlace:!1,replace:!1,top:!0};function n(){try{return{...t,...JSON.parse(Spicetify.LocalStorage.get(e)||`{}`)}}catch{return{...t}}}function r(t,r){Spicetify.LocalStorage.set(e,JSON.stringify({...n(),[t]:r}))}function i(e){return typeof e==`string`&&e.startsWith(`spotify:track:`)}function a(e){return typeof e==`string`&&/^spotify:(user:[^:]+:)?playlist:[^:]+$/.test(e)}function o(e,t,...n){let r=Spicetify.Locale?.get?.(e,...n);return r&&r!=e&&!r.includes(`{`)?r:t}function s(e,t=!1){let n=t?`replace it`:`save anyway`;Spicetify.showNotification(`Already in “${e}” in another version. Add again to ${n}.`,!0)}function c(e=[]){return e.flatMap(e=>e.type==`folder`?c(e.items):e.type==`playlist`&&(e.canAdd??e.isOwnedBySelf)?[e]:[])}async function l(){return c((await Spicetify.Platform.RootlistAPI.getContents()).items)}let u=`addToTop:target`,d={name:``,uri:``};function f(){return Spicetify.Platform.LocalStorageAPI.getItem(u)}function p(e){let{name:t=``,uri:n}=e??{};return a(n)?{name:t,uri:n}:null}function m(){try{return p(JSON.parse(Spicetify.LocalStorage.get(u)||`null`))}catch{return null}}function h(){return p(f())}function g(){return n().button?h():null}function _(e){let{name:t,uri:n}=e??d;Spicetify.Platform.LocalStorageAPI.setItem(u,{uri:n,name:t})}async function ee(){let e=typeof f()?.uri==`string`,t=e?h():m();if(!t)return;let n=await l().catch(()=>null);if(!n)return;let r=n.some(({uri:e})=>e==t.uri);r&&!e?_(t):!r&&e&&(_(null),Spicetify.showNotification(`“${t.name}” is no longer available: + now saves to Liked Songs`,!0))}let v=/* @__PURE__ */ new Map,y=/* @__PURE__ */ new Map;function b(e,t,n){return e&&t&&n?{artist:t,duration:n,name:e}:null}function x({artists:e,duration:t,name:n}){return b(n,e?.[0]?.name,t?.milliseconds)}function S(e){return v.get(e)}async function te(e){try{let{data:t,errors:n}=await Spicetify.GraphQL.Request(Spicetify.GraphQL.Definitions.decorateContextTracks,{uris:e}),r=n?.length?[]:t?.tracks??[];r.forEach((t,n)=>{let i=r.length==e.length?e[n]:t?.uri;i&&v.set(i,b(t?.name,t?.artists?.items?.[0]?.profile?.name,(t?.duration??t?.trackDuration)?.totalMilliseconds))})}catch{}let t=e.filter(e=>!v.has(e));t.forEach(e=>v.set(e,null)),setTimeout(()=>t.forEach(e=>v.delete(e)),6e4)}function ne(e){let t=e.filter(e=>!v.has(e)&&!y.has(e));return Array.from({length:Math.ceil(t.length/50)},(e,n)=>t.slice(n*50,(n+1)*50)).forEach(e=>{let t=te(e).finally(()=>e.forEach(e=>y.delete(e)));e.forEach(e=>y.set(e,t))}),Promise.all(e.map(e=>y.get(e)))}function re(e,t){return e&&t?[e.memoizedProps,...re(e.return,t-1)]:[]}function C(e){return re(Object.entries(e).find(([e])=>e.startsWith(`__reactFiber$`))?.[1],40)}function w(e){let t=C(e).find(e=>typeof e?.curateUri==`function`||typeof e?.curateDefault==`function`);return i(t?.uri)?t.uri:null}function ie(e,t){let n=C(e),r=n.findIndex(e=>typeof e?.handleContextMenu==`function`),i=n[r]?.handleContextMenu,a=n.slice(r).some(e=>typeof e?.onChangesSaved==`function`);return!i||!a?!1:(i({preventDefault(){},stopPropagation(){},persist(){},target:e,currentTarget:e,clientX:t.clientX,clientY:t.clientY,nativeEvent:t}),!0)}let T=/* @__PURE__ */ new Map;function E({artist:e,name:t}){return`${t.trim()}
${e.trim()}`.normalize(`NFKC`).toLowerCase()}var D=class{keys=/* @__PURE__ */ new Map;versions=/* @__PURE__ */ new Map;add(e,t){this.delete(e);let n=t?E(t):null;if(this.keys.set(e,n),t&&n){let r=this.versions.get(n)??/* @__PURE__ */ new Map;this.versions.set(n,r.set(e,t.duration))}}clear(){this.keys.clear(),this.versions.clear()}delete(e){let t=this.keys.get(e);t&&this.versions.get(t)?.delete(e),this.keys.delete(e)}has(e){return this.keys.has(e)}versionsOf(e,t){return!t||this.has(e)?[]:[...this.versions.get(E(t))??[]].filter(([,e])=>Math.abs(e-t.duration)<=2e3).map(([e])=>e)}hasOtherVersion(e,t){return this.versionsOf(e,t).length>0}};function O(e){let t=T.get(e);return t&&Date.now()-t<15e3?(T.delete(e),!0):(T.set(e,Date.now()),!1)}let k=new D,A=!1;function ae(e,t,n,r){if(e.getAttribute(`aria-checked`)!=`false`)return;let i=w(e);if(i){if(n&&k.has(i))return`added`;if(t.duplicates){let e=S(i);if(e===void 0)r.add(i);else if(k.hasOtherVersion(i,e))return`duplicate`}return n?`ready`:void 0}}function oe(){let e=n(),t=g(),r=/* @__PURE__ */ new Set;document.querySelectorAll(`button[aria-checked]`).forEach(n=>{let i=ae(n,e,t,r);n.dataset.addToTop!=i&&(i?n.dataset.addToTop=i:delete n.dataset.addToTop)}),r.size&&ne([...r]).then(j)}function se(e){let t=g()?.name??`Liked Songs`;return e==`added`?o(`contextmenu.add-to-playlist`,`Add to playlist`):e==`duplicate`?`Already in ${t} in another version`:o(`web-player.assisted-curation.add-button.add-to-named`,`Add to ${t}`,t)}function ce(){let e=document.querySelector(`button[data-add-to-top]:hover, button[data-add-to-top]:focus-visible`);if(!e)return;let t=se(e.dataset.addToTop);document.querySelectorAll(`[role="tooltip"]`).forEach(n=>{let r=n.firstChild;r?.nodeType==Node.TEXT_NODE&&r.nodeValue==e.getAttribute(`aria-label`)&&(r.nodeValue=t)})}function j(){A||(A=!0,requestAnimationFrame(()=>{A=!1,oe(),ce()}))}function le(){new MutationObserver(()=>{ce(),j()}).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`aria-checked`,`aria-label`]})}function ue({path:e}){return/* @__PURE__ */ Spicetify.React.createElement(`svg`,{viewBox:`0 0 24 24`,width:`22`,height:`22`,fill:`currentColor`,"aria-hidden":`true`},/* @__PURE__ */ Spicetify.React.createElement(`path`,{d:e}))}function de(e){let t=e?.[0]?.url||``;return t.startsWith(`spotify:image:`)?`https://i.scdn.co/image/${t.slice(14)}`:t.startsWith(`spotify:mosaic:`)?`https://mosaic.scdn.co/300/${t.slice(15).replaceAll(`:`,``)}`:t}function et({images:e}){let[t,n]=Spicetify.React.useState(!1),r=de(e);return/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-cover`},/* @__PURE__ */ Spicetify.React.createElement(ue,{path:`M9 4v11.3A3.5 3.5 0 1 0 11 18.5V8h7v4.3a3.5 3.5 0 1 0 2 3.2V4z`}),r&&!t&&/* @__PURE__ */ Spicetify.React.createElement(`img`,{src:r,alt:``,loading:`lazy`,onError:()=>n(!0)}))}let M=null;function N({action:e,onChoose:t}){let n=e=>{t(e),Spicetify.PopupModal.hide()};return/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-actions`},/* @__PURE__ */ Spicetify.React.createElement(`button`,{type:`button`,className:`att-action`,onClick:()=>n(!1)},`Cancel`),/* @__PURE__ */ Spicetify.React.createElement(`button`,{type:`button`,className:`att-action att-primary`,onClick:()=>n(!0)},e))}function tt({action:e,answer:t,text:n}){return Spicetify.React.useEffect(()=>()=>t(!1),[]),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},n),/* @__PURE__ */ Spicetify.React.createElement(N,{action:e,onChoose:t}))}function nt({answer:e,text:t,versions:n}){let r=n.map(({uid:e})=>e),[i,a]=Spicetify.React.useState(r),o=i.length==r.length;Spicetify.React.useEffect(()=>()=>e(null),[]);let s=(e,t)=>a(t?[...i,e]:i.filter(t=>t!=e));return/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},t),/* @__PURE__ */ Spicetify.React.createElement(`button`,{type:`button`,className:`att-all`,onClick:()=>a(o?[]:r)},o?`Deselect all`:`Select all`),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-list`},n.map(({album:e,name:t,position:n,uid:r})=>/* @__PURE__ */ Spicetify.React.createElement(`label`,{key:r,className:`att-row`},/* @__PURE__ */ Spicetify.React.createElement(et,{images:e?.images}),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-text`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},t),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},e?.name,` · #`,n)),/* @__PURE__ */ Spicetify.React.createElement(`input`,{type:`checkbox`,className:`att-pick`,checked:i.includes(r),onChange:e=>s(r,e.target.checked)})))),/* @__PURE__ */ Spicetify.React.createElement(N,{action:i.length?`Replace`:`Add anyway`,onChoose:t=>e(t?n.filter(({uid:e})=>i.includes(e)):null)}))}function P(e,t){return M?.(),new Promise(n=>{M=()=>n(e),setTimeout(()=>Spicetify.PopupModal.display({title:`Already added`,content:t(n)}))})}function rt(e,t){return P(!1,n=>/* @__PURE__ */ Spicetify.React.createElement(tt,{action:t,answer:n,text:e}))}function F(e,t){return P(null,n=>/* @__PURE__ */ Spicetify.React.createElement(nt,{answer:n,text:`“${e}” already has other versions. Pick the ones to remove.`,versions:t}))}let I=/* @__PURE__ */ new Map,L=/* @__PURE__ */ new Map;function R(e,t){let n=t.map(t=>`${e} ${t}`);return n.forEach(e=>I.set(e,Date.now())),()=>n.forEach(e=>I.delete(e))}function it(e,t){return Date.now()-(I.get(`${e} ${t}`)??0)<1e4}function z(e){let t=new D;return e.forEach(e=>t.add(e.uri,x(e))),t}async function B(e,t){await ne(t);let n=z(e);return t.filter(e=>n.hasOtherVersion(e,S(e)))}function V(e,t,r){if(!n().replace)return[];let i=z(e),a=r.map(e=>({by:e,others:i.versionsOf(e,S(e))}));return e.flatMap((e,n)=>{let r=a.find(({others:t})=>t.includes(e.uri))?.by;return r&&!t.includes(e.uri)?[{...e,by:r,position:n+1}]:[]})}function H(e){return e.length>new Set(e.map(({by:e})=>e)).size}function U(e,t){t.forEach(({by:n})=>L.set(`${e} ${n}`,t.filter(e=>e.by==n)))}function at(e,t){return t.flatMap(t=>{let n=L.get(`${e} ${t}`)??[];return L.delete(`${e} ${t}`),n})}function ot(e,t){t.forEach(t=>{I.delete(`${e} ${t}`),L.delete(`${e} ${t}`)})}async function W(e,t){if(!n().duplicates)return t;try{let n=Spicetify.Platform.PlaylistAPI,r=t.filter(t=>i(t)&&!it(e,t));if(!r.length)return t;let{items:a}=await n.getContents(e),o=await B(a,r);if(!o.length)return t;let{name:s}=await n.getMetadata(e),c=o.length==1?`This song is`:`${o.length} of these songs are`,l=V(a,t,o),u=H(l)?await F(s,l):await rt(`${c} already in “${s}” in another version.`,l.length?`Replace`:`Add anyway`)&&l;return u?(U(e,u),t):(Spicetify.showNotification(`Other version not added to “${s}”`),t.filter(e=>!o.includes(e)))}catch{return t}}let G=Promise.resolve();async function st(e,t,n){let r=await B(t,n);if(!r.length)return n;let i=V(t,n,r),a=n.filter(e=>!r.includes(e));if(H(i)){let t=await F(e.name,i);return t?(U(e.uri,t),n):a}return O(`${e.uri} ${r}`)?(U(e.uri,i),n):(s(e.name,i.length>0),a)}function K(e,t,{checkVersions:r,top:i}){return G=G.then(async()=>{try{let a=Spicetify.Platform.PlaylistAPI,{items:o}=await a.getContents(e.uri),s=r&&n().duplicates?await st(e,o,t):t,c=o.filter(e=>s.includes(e.uri));if(i||(s=s.filter(e=>!c.some(t=>t.uri==e))),!s.length)return;let l=R(e.uri,s);await a.add(e.uri,s,i?{before:`start`}:{after:`end`}).finally(l),i&&c.length&&await a.remove(e.uri,c.map(({uri:e,uid:t})=>({uri:e,uid:t}))).catch(()=>Spicetify.showNotification(`Could not remove the previous copy`,!0)),g()?.uri==e.uri&&(s.forEach(e=>k.add(e,S(e))),j())}catch{Spicetify.showNotification(`Could not add to “${e.name}”`,!0)}})}function q(e){e.preventDefault(),e.stopImmediatePropagation()}function ct(e){let t=e.target instanceof Element&&e.target.closest(`button[aria-checked="false"]`),r=t&&w(t);if(!t||!r)return;let i=n(),a=g();a?(q(e),k.has(r)?ie(t,e)||Spicetify.showNotification(`Could not open the playlist menu`,!0):K(a,[r],{checkVersions:!0,top:i.top})):i.duplicates&&k.hasOtherVersion(r,S(r))&&!O(`liked ${r}`)&&(q(e),s(`Liked Songs`))}function lt(){window.addEventListener(`click`,ct,!0)}let J=`liked`,Y=[];function X(){return g()?.uri??(n().duplicates?J:null)}async function ut(e){return e==J?(await Spicetify.Platform.LibraryAPI?.getTracks?.({limit:2**53-1}))?.items??[]:(await Spicetify.Platform.PlaylistAPI.getContents(e)).items}async function Z(){let e=X();try{let t=e?await ut(e):[];if(X()!=e)return;k.clear(),t.forEach(e=>k.add(e.uri,x(e)))}catch{}j()}function Q(){Y.forEach(e=>e()),Y=[],k.clear();let e=X(),t=e==J?Spicetify.Platform.LibraryAPI:Spicetify.Platform.PlaylistAPI,n=e?t?.getEvents?.():null;if(n?.addListener){let t=(e,t,r)=>{let i=n.addListener(e,t,r);Y.push(typeof i==`function`?()=>i():()=>n.removeListener?.(e,t))};e==J?(t(`update`,()=>Z()),t(`operation_complete`,()=>Z())):e&&(t(`update`,()=>Z(),{uri:e}),t(`operation_complete`,t=>{t?.data?.uri&&t.data.uri!=e||Z()}))}j(),Z()}function dt(){let e=Spicetify.Platform.PlaylistAPI,t=e.add.bind(e);e.add=async(r,i,a,...o)=>{let s=await W(r,i);if(i.length&&!s.length)return;let c=at(r,s),l=n().inPlace?c.filter(({by:e},t)=>c.findIndex(t=>t.by==e)==t):[];await l.reduce(async(e,{by:n,uid:i})=>{await e,await t(r,[n],{before:{uid:i}},...o)},Promise.resolve(null));let u=s.filter(e=>!l.some(t=>t.by==e)),d=u.length||!l.length?await t(r,u,n().top&&(!a||a.after==`end`)?{before:`start`}:a,...o):null;return c.length&&await e.remove(r,c.map(({uid:e,uri:t})=>({uid:e,uri:t}))).catch(()=>Spicetify.showNotification(`Could not remove the old version`,!0)),d}}async function en(e,t){return i(e)?t.reduce(async(t,n)=>{let r=await t;return a(n)&&!(await W(n,[e])).length?r:(R(n,[e]),[...r,n])},Promise.resolve([])):t}function tn(){let e=Spicetify.Platform.CurationAPI;if(!e?.curateItems)return;let t=e.curateItems.bind(e),r=async(e,r=[],o=[],...s)=>{let c=await en(e,r);if(r.length&&!c.length&&!o.length)return null;let{replace:l,top:u}=n(),d=(u||l)&&i(e)?c.filter(a):[],f=c.filter(e=>!d.includes(e)),p=g();p&&o.includes(p.uri)&&(k.delete(e),j());let m=null;return(!d.length||f.length||o.length)&&(m=await t(e,f,o,...s)),await d.reduce(async(t,n)=>{await t;let{name:r}=await Spicetify.Platform.PlaylistAPI.getMetadata(n).catch(()=>({name:`your playlist`}));await K({uri:n,name:r},[e],{top:u})},Promise.resolve()),m};e.curateItems=(e,t=[],...n)=>r(e,t,...n).finally(()=>t.forEach(t=>ot(t,[e])))}function nn(){dt(),tn()}function rn({totalLength:e}){return Number.isFinite(e)?`${e} ${e==1?`song`:`songs`}`:`Playlist`}function an({current:e,onSelect:t,playlist:n}){return/* @__PURE__ */ Spicetify.React.createElement(`button`,{type:`button`,className:`att-row`,"aria-current":e||void 0,onClick:t},/* @__PURE__ */ Spicetify.React.createElement(et,{images:n.images}),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-text`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},n.name),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},rn(n))),e&&/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-check`}))}function on({failed:e,onPick:t,playlists:n,selected:r}){let[i,a]=Spicetify.React.useState(``),o=Spicetify.React.useRef(null);Spicetify.React.useEffect(()=>{requestAnimationFrame(()=>o.current?.focus())},[]);let s=i.trim().toLocaleLowerCase(),c=n.filter(e=>e.name.toLocaleLowerCase().includes(s)),l=e=>{Spicetify.PopupModal.hide(),t(e)},u=``;return e?u=`Could not load your playlists.`:n.length?c.length||(u=`No playlists found.`):u=`You have no playlist you can add songs to.`,/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},`Songs you save with + go to the one you pick.`),/* @__PURE__ */ Spicetify.React.createElement(`input`,{ref:o,type:`search`,className:`att-search`,placeholder:`Find a playlist`,"aria-label":`Find a playlist`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.key==`Enter`&&s&&c[0]&&l(c[0])}}),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-list`},c.map(e=>/* @__PURE__ */ Spicetify.React.createElement(an,{key:e.uri,current:e.uri==r,onSelect:()=>l(e),playlist:e}))),u&&/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},u))}async function sn(e,t){let n=[],r=!1;try{n=await l()}catch{r=!0}Spicetify.PopupModal.display({title:`Playlist for the + button`,content:/* @__PURE__ */ Spicetify.React.createElement(on,{failed:r,onPick:e,playlists:n,selected:t})})}let cn=[{feature:`button`,name:`+ button saves to your playlist`,detail:`When off, it saves to Liked Songs as usual.`},{feature:`top`,name:`New songs go to the top`,detail:`With + and with Spotify’s own menus.`},{feature:`duplicates`,name:`Spot other versions of a song`,detail:`Grey tick, and a warning before saving a copy.`},{feature:`replace`,name:`Replace the other version`,detail:`When you confirm, the old one is removed. With several, you pick.`},{feature:`inPlace`,name:`Keep the old song’s spot`,detail:`When off, the new one goes where new songs go.`}];function $(e){_(e),Q()}function ln(e){setTimeout(e)}function un(){let e=e=>{$(e),ln(tr)};ln(()=>sn(e,h()?.uri))}function dn(e,{duplicates:t,replace:n}){return e==`inPlace`?!t||!n:e==`replace`&&!t}function er(){let[e,t]=Spicetify.React.useState(n),i=(e,i)=>{r(e,i),t(n()),Q()};return/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`button`,{type:`button`,className:`att-row`,disabled:!e.button,onClick:un},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-text`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},`Playlist for the + button`),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},h()?.name??`Liked Songs`)),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-change`},`Change`)),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-options`},cn.map(({detail:t,feature:n,name:r})=>/* @__PURE__ */ Spicetify.React.createElement(`label`,{key:n,className:`att-option`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-text`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},r),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},t)),/* @__PURE__ */ Spicetify.React.createElement(`input`,{type:`checkbox`,role:`switch`,className:`att-switch`,checked:e[n],disabled:dn(n,e),onChange:e=>i(n,e.target.checked)})))))}function tr(){Spicetify.PopupModal.display({title:`Playlist Tools`,content:/* @__PURE__ */ Spicetify.React.createElement(er,null)})}async function nr([e]){if(h()?.uri==e)return $(null);try{let t=await Spicetify.Platform.PlaylistAPI.getMetadata(e);if(!(t.canAdd??t.isOwnedBySelf)){Spicetify.showNotification(`You cannot add songs to this playlist`,!0);return}$({uri:e,name:t.name})}catch{Spicetify.showNotification(`Could not read this playlist`,!0)}}function rr(){new Spicetify.Menu.Item(`Playlist Tools`,!1,tr).register();let e=new Spicetify.ContextMenu.Item(`Use for the + button`,nr,t=>!n().button||t.length!=1||!a(t[0])?!1:(e.name=h()?.uri==t[0]?`Stop using for the + button`:`Use for the + button`,!0));e.register()}var ir=`button:is([data-add-to-top="added"], [data-add-to-top="duplicate"]) {
  position: relative;
  opacity: 1 !important;
}

button:is([data-add-to-top="added"], [data-add-to-top="duplicate"]) > * {
  visibility: hidden;
}

button:is([data-add-to-top="added"], [data-add-to-top="duplicate"]):after {
  content: "";
  background-color: var(--spice-button, #1ed760);
  width: 16px;
  height: 16px;
  margin: auto;
  position: absolute;
  inset: 0;
}

button[data-add-to-top="duplicate"]:after {
  background-color: var(--spice-subtext, #b3b3b3);
}

button[data-add-to-top="added"]:after, button[data-add-to-top="duplicate"]:after, .att-check {
  mask: var(--att-tick) center / contain no-repeat;
  -webkit-mask: var(--att-tick) center / contain no-repeat;
}

.att-picker {
  flex-direction: column;
  gap: 12px;
  display: flex;
}

.att-hint {
  color: var(--spice-subtext, #b3b3b3);
  margin: 0;
  font-size: .875rem;
}

.att-search {
  box-sizing: border-box;
  width: 100%;
  height: 40px;
  color: var(--spice-text, #fff);
  background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), .1);
  border: 1px solid #0000;
  border-radius: 4px;
  flex: none;
  padding: 0 12px;
}

.att-search:focus {
  border-color: var(--spice-subtext, #b3b3b3);
  outline: none;
}

.att-list {
  flex-direction: column;
  gap: 2px;
  max-height: 50vh;
  margin: 0 -8px;
  display: flex;
  overflow-y: auto;
}

.att-row {
  width: 100%;
  color: var(--spice-text, #fff);
  text-align: left;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 6px;
  flex: none;
  align-items: center;
  gap: 12px;
  padding: 8px;
  transition: background-color .15s;
  display: flex;
}

.att-row:hover, .att-row:focus-visible {
  background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), .1);
}

.att-row:focus-visible {
  outline: 2px solid var(--spice-text, #fff);
  outline-offset: -2px;
}

.att-row[aria-current] .att-name {
  color: var(--spice-button, #1ed760);
}

.att-cover {
  background: var(--spice-card, #282828);
  height: 48px;
  color: var(--spice-subtext, #b3b3b3);
  border-radius: 4px;
  flex: 0 0 48px;
  justify-content: center;
  align-items: center;
  display: flex;
  position: relative;
  overflow: hidden;
}

.att-cover img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.att-text {
  flex-direction: column;
  flex: 1;
  gap: 2px;
  min-width: 0;
  display: flex;
}

.att-name, .att-detail {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.att-name {
  font-size: 1rem;
}

.att-detail {
  color: var(--spice-subtext, #b3b3b3);
  font-size: .8125rem;
}

.att-all {
  color: var(--spice-subtext, #b3b3b3);
  cursor: pointer;
  background: none;
  border: 0;
  align-self: flex-end;
  padding: 0;
  font-size: .875rem;
  font-weight: 700;
}

.att-all:hover {
  color: var(--spice-text, #fff);
}

.att-all:focus-visible {
  outline: 2px solid var(--spice-text, #fff);
  outline-offset: 2px;
}

.att-pick {
  margin: 0;
  width: 18px;
  height: 18px;
  accent-color: var(--spice-button, #1ed760);
  cursor: pointer;
  flex: 0 0 18px;
  margin-inline-end: 4px;
}

.att-check {
  background-color: var(--spice-button, #1ed760);
  flex: 0 0 16px;
  height: 16px;
  margin-inline-end: 4px;
}

.att-actions {
  justify-content: flex-end;
  gap: 8px;
  display: flex;
}

.att-action {
  color: var(--spice-text, #fff);
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 500px;
  padding: 8px 24px;
  font-weight: 700;
}

.att-primary {
  background: var(--spice-button, #1ed760);
  color: #000;
}

.att-action:focus-visible {
  outline: 2px solid var(--spice-text, #fff);
  outline-offset: 2px;
}

.att-row:disabled {
  opacity: .4;
  cursor: default;
  background: none;
}

.att-picker > .att-row {
  width: calc(100% + 16px);
  margin: 0 -8px;
}

.att-change {
  color: var(--spice-subtext, #b3b3b3);
  font-size: .875rem;
  font-weight: 700;
}

.att-options {
  flex-direction: column;
  gap: 16px;
  display: flex;
}

.att-option {
  cursor: pointer;
  align-items: center;
  gap: 16px;
  display: flex;
}

.att-option .att-name, .att-option .att-detail {
  white-space: normal;
}

.att-switch {
  appearance: none;
  background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), .3);
  cursor: pointer;
  border-radius: 12px;
  flex: 0 0 42px;
  height: 24px;
  margin: 0;
  transition: background-color .15s;
  position: relative;
}

.att-switch:after {
  content: "";
  background: #fff;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  transition: transform .15s;
  position: absolute;
  top: 2px;
  left: 2px;
}

.att-switch:checked {
  background: var(--spice-button, #1ed760);
}

.att-switch:checked:after {
  transform: translateX(18px);
}

.att-switch:focus-visible {
  outline: 2px solid var(--spice-text, #fff);
  outline-offset: 2px;
}

.att-switch:disabled {
  opacity: .4;
  cursor: default;
}
`;let ar=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
    <path fill-rule="evenodd" d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM3.5 8.2l1.2-1.2 2.1 2.1 4.5-4.5 1.2 1.2-5.7 5.7z"/>
</svg>
`)}")`;function or(){document.documentElement.style.setProperty(`--att-tick`,ar);let e=document.createElement(`style`);e.textContent=ir,document.head.append(e)}function sr(){return typeof Spicetify<`u`&&!!(Spicetify.Platform?.PlaylistAPI&&Spicetify.Platform?.RootlistAPI&&Spicetify.Platform?.LocalStorageAPI&&Spicetify.React&&Spicetify.ContextMenu&&Spicetify.Menu&&Spicetify.PopupModal&&Spicetify.LocalStorage&&Spicetify.showNotification)}function cr(){sr()?(nn(),lt(),or(),le(),ee().finally(Q),rr()):setTimeout(cr,100)}cr()})();