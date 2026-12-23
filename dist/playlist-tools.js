// NAME: Playlist Tools
// AUTHOR: lorypelli
// DESCRIPTION: Make the + button save songs to the top of a playlist you choose.
(function(){let e={alreadyIn:(e,t)=>`${e==1?`This song is`:`${e} of these songs are`} already in “${t}” with another version.`,cannotAdd:`You cannot add songs to this playlist`,couldNotAdd:e=>`Could not add to “${e}”`,couldNotLoad:`Could not load your playlists.`,couldNotOpenMenu:`Could not open the playlist menu`,couldNotRemoveCopy:`Could not remove the previous copy`,couldNotRemoveVersion:`Could not remove the old version`,deselectAll:`Deselect all`,duplicate:e=>`Already in ${e} with another version`,noEditablePlaylist:`You have no playlist you can add songs to.`,notAdded:e=>`Other version not added to “${e}”`,options:{button:{name:`+ button saves to your playlist`,get detail(){return`When off, it saves to ${i()} as usual.`}},top:{name:`New songs go to the top`,detail:`With + and with Spotify’s own menus.`},duplicates:{name:`Spot other versions of a song`,detail:`Grey tick, and a warning before saving a copy.`},replace:{name:`Replace the other version`,detail:`When you confirm, the old one is removed. With several, you pick.`},inPlace:{name:`Keep the old song’s spot`,detail:`When off, the new one goes where new songs go.`}},pickHint:`Songs you save with + go to the one you pick.`,pickVersions:e=>`“${e}” already has other versions. Pick the ones to remove.`,replace:`Replace`,stopUsing:`Stop using for the + button`,targetGone:e=>`“${e}” is no longer available: + now saves to ${i()}`,targetTitle:`Playlist for the + button`,use:`Use for the + button`,warnOtherVersion:(e,t)=>`Already in “${e}” with another version. Add again to ${t?`replace it`:`save anyway`}.`},t={alreadyIn:(e,t)=>e==1?`Di questo brano c’è già un’altra versione in “${t}”.`:`Di ${e} di questi brani c’è già un’altra versione in “${t}”.`,cannotAdd:`Non puoi aggiungere brani a questa playlist`,couldNotAdd:e=>`Impossibile aggiungere a “${e}”`,couldNotLoad:`Impossibile caricare le tue playlist.`,couldNotOpenMenu:`Impossibile aprire il menu delle playlist`,couldNotRemoveCopy:`Impossibile rimuovere la copia precedente`,couldNotRemoveVersion:`Impossibile rimuovere la vecchia versione`,deselectAll:`Deseleziona tutto`,duplicate:e=>`C’è già un’altra versione in ${e}`,noEditablePlaylist:`Non hai playlist a cui aggiungere brani.`,notAdded:e=>`Altra versione non aggiunta a “${e}”`,options:{button:{name:`Il pulsante + salva nella tua playlist`,get detail(){return`Se disattivato, salva nei ${i()} come al solito.`}},top:{name:`Nuovi brani in cima`,detail:`Con + e con i menu di Spotify.`},duplicates:{name:`Rileva altre versioni di un brano`,detail:`Spunta grigia e un avviso prima di salvare un doppione.`},replace:{name:`Sostituisci l’altra versione`,detail:`Quando confermi, la vecchia viene rimossa. Se sono più di una, scegli tu.`},inPlace:{name:`Mantieni la posizione del vecchio brano`,detail:`Se disattivato, il nuovo va dove vanno i nuovi brani.`}},pickHint:`I brani che salvi con + vanno in quella che scegli.`,pickVersions:e=>`“${e}” contiene già altre versioni. Scegli quali rimuovere.`,replace:`Sostituisci`,stopUsing:`Non usare più per il pulsante +`,targetGone:e=>`“${e}” non è più disponibile: ora + salva nei ${i()}`,targetTitle:`Playlist per il pulsante +`,use:`Usa per il pulsante +`,warnOtherVersion:(e,t)=>`In “${e}” c’è già un’altra versione. Aggiungi di nuovo per ${t?`sostituirla`:`salvare comunque`}.`};function n(){return Spicetify.Locale?.getLocale?.().startsWith(`it`)?t:e}function r(e,t,...n){let r=Spicetify.Locale?.get?.(e,...n);return r&&r!=e&&!r.includes(`{`)?r:t}function i(){return r(`sidebar.liked_songs`,`Liked Songs`)}function a(){return r(`duplicate.tracks.addAnyway`,`Add anyway`)}let o=`addToTop:settings`,s={button:!0,duplicates:!0,inPlace:!1,replace:!1,top:!0};function c(){try{return{...s,...JSON.parse(Spicetify.LocalStorage.get(o)||`{}`)}}catch{return{...s}}}function l(e,t){Spicetify.LocalStorage.set(o,JSON.stringify({...c(),[e]:t}))}function u(e){return typeof e==`string`&&e.startsWith(`spotify:track:`)}function d(e){return typeof e==`string`&&/^spotify:(user:[^:]+:)?playlist:[^:]+$/.test(e)}function f(e,t=!1){Spicetify.showNotification(n().warnOtherVersion(e,t),!0)}function p(e=[]){return e.flatMap(e=>e.type==`folder`?p(e.items):e.type==`playlist`&&(e.canAdd??e.isOwnedBySelf)?[e]:[])}async function m(){return p((await Spicetify.Platform.RootlistAPI.getContents()).items)}let h=`addToTop:target`,ee={name:``,uri:``};function te(){return Spicetify.Platform.LocalStorageAPI.getItem(h)}function g(e){let{name:t=``,uri:n}=e??{};return d(n)?{name:t,uri:n}:null}function ne(){try{return g(JSON.parse(Spicetify.LocalStorage.get(h)||`null`))}catch{return null}}function _(){return g(te())}function v(){return c().button?_():null}function y(e){let{name:t,uri:n}=e??ee;Spicetify.Platform.LocalStorageAPI.setItem(h,{uri:n,name:t})}async function re(){let e=typeof te()?.uri==`string`,t=e?_():ne();if(!t)return;let r=await m().catch(()=>null);if(!r)return;let i=r.some(({uri:e})=>e==t.uri);i&&!e?y(t):!i&&e&&(y(null),Spicetify.showNotification(n().targetGone(t.name),!0))}let b=/* @__PURE__ */ new Map,x=/* @__PURE__ */ new Map;function S(e,t,n){return e&&t&&n?{artist:t,duration:n,name:e}:null}function C({artists:e,duration:t,name:n}){return S(n,e?.[0]?.name,t?.milliseconds)}function w(e){return b.get(e)}async function ie(e){try{let{data:t,errors:n}=await Spicetify.GraphQL.Request(Spicetify.GraphQL.Definitions.decorateContextTracks,{uris:e}),r=n?.length?[]:t?.tracks??[];r.forEach((t,n)=>{let i=r.length==e.length?e[n]:t?.uri;i&&b.set(i,S(t?.name,t?.artists?.items?.[0]?.profile?.name,(t?.duration??t?.trackDuration)?.totalMilliseconds))})}catch{}let t=e.filter(e=>!b.has(e));t.forEach(e=>b.set(e,null)),setTimeout(()=>t.forEach(e=>b.delete(e)),6e4)}function ae(e){let t=e.filter(e=>!b.has(e)&&!x.has(e));return Array.from(Array(Math.ceil(t.length/50)).keys(),e=>t.slice(e*50,(e+1)*50)).forEach(e=>{let t=ie(e).finally(()=>e.forEach(e=>x.delete(e)));e.forEach(e=>x.set(e,t))}),Promise.all(e.map(e=>x.get(e)))}function oe(e,t){return e&&t?[e.memoizedProps,...oe(e.return,t-1)]:[]}function se(e){return oe(Object.entries(e).find(([e])=>e.startsWith(`__reactFiber$`))?.[1],40)}function T(e){let t=se(e).find(e=>typeof e?.curateUri==`function`||typeof e?.curateDefault==`function`);return u(t?.uri)?t.uri:null}function ce(e,t){let n=se(e),r=n.findIndex(e=>typeof e?.handleContextMenu==`function`),i=n[r]?.handleContextMenu,a=n.slice(r).some(e=>typeof e?.onChangesSaved==`function`);return!i||!a?!1:(i({preventDefault(){},stopPropagation(){},persist(){},target:e,currentTarget:e,clientX:t.clientX,clientY:t.clientY,nativeEvent:t}),!0)}let E=/* @__PURE__ */ new Map;function le({artist:e,name:t}){return`${t.trim()}
${e.trim()}`.normalize(`NFKC`).toLowerCase()}var D=class{keys=/* @__PURE__ */ new Map;versions=/* @__PURE__ */ new Map;add(e,t){this.delete(e);let n=t?le(t):null;if(this.keys.set(e,n),t&&n){let r=this.versions.get(n)??/* @__PURE__ */ new Map;this.versions.set(n,r.set(e,t.duration))}}clear(){this.keys.clear(),this.versions.clear()}delete(e){let t=this.keys.get(e);t&&this.versions.get(t)?.delete(e),this.keys.delete(e)}has(e){return this.keys.has(e)}versionsOf(e,t){return!t||this.has(e)?[]:[...this.versions.get(le(t))??[]].flatMap(([e,n])=>Math.abs(n-t.duration)<=2e3?[e]:[])}hasOtherVersion(e,t){return this.versionsOf(e,t).length>0}};function ue(e){let t=E.get(e);return t&&Date.now()-t<15e3?(E.delete(e),!0):(E.set(e,Date.now()),!1)}let O=new D,k=!1;function de(e,t,n,r){if(e.getAttribute(`aria-checked`)!=`false`)return;let i=T(e);if(i){if(n&&O.has(i))return`added`;if(t.duplicates){let e=w(i);if(e===void 0)r.add(i);else if(O.hasOtherVersion(i,e))return`duplicate`}return n?`ready`:void 0}}function et(){let e=c(),t=v(),n=/* @__PURE__ */ new Set;document.querySelectorAll(`button[aria-checked]`).forEach(r=>{let i=de(r,e,t,n);r.dataset.addToTop!=i&&(i?r.dataset.addToTop=i:delete r.dataset.addToTop)}),n.size&&ae([...n]).then(A)}function tt(e){let t=v()?.name??i();return e==`added`?r(`contextmenu.add-to-playlist`,`Add to playlist`):e==`duplicate`?n().duplicate(t):r(`web-player.assisted-curation.add-button.add-to-named`,`Add to ${t}`,t)}function nt(){let e=document.querySelector(`button[data-add-to-top]:hover, button[data-add-to-top]:focus-visible`);if(!e)return;let t=tt(e.dataset.addToTop);document.querySelectorAll(`[role="tooltip"]`).forEach(n=>{let r=n.firstChild;r?.nodeType==Node.TEXT_NODE&&r.nodeValue==e.getAttribute(`aria-label`)&&(r.nodeValue=t)})}function A(){k||(k=!0,requestAnimationFrame(()=>{k=!1,et(),nt()}))}function rt(){new MutationObserver(()=>{nt(),A()}).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`aria-checked`,`aria-label`]})}function it({path:e}){return/* @__PURE__ */ Spicetify.React.createElement(`svg`,{viewBox:`0 0 24 24`,width:`22`,height:`22`,fill:`currentColor`,"aria-hidden":`true`},/* @__PURE__ */ Spicetify.React.createElement(`path`,{d:e}))}function at(e){let t=e?.[0]?.url||``;return t.startsWith(`spotify:image:`)?`https://i.scdn.co/image/${t.slice(14)}`:t.startsWith(`spotify:mosaic:`)?`https://mosaic.scdn.co/300/${t.slice(15).replaceAll(`:`,``)}`:t}function j({images:e}){let[t,n]=Spicetify.React.useState(!1),r=at(e);return/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-cover`},/* @__PURE__ */ Spicetify.React.createElement(it,{path:`M9 4v11.3A3.5 3.5 0 1 0 11 18.5V8h7v4.3a3.5 3.5 0 1 0 2 3.2V4z`}),r&&!t&&/* @__PURE__ */ Spicetify.React.createElement(`img`,{src:r,alt:``,loading:`lazy`,onError:()=>n(!0)}))}let M=null;function N({action:e,onChoose:t}){let n=e=>{t(e),Spicetify.PopupModal.hide()};return/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-actions`},/* @__PURE__ */ Spicetify.React.createElement(Spicetify.ReactComponent.ButtonTertiary,{onClick:()=>n(!1)},r(`playlist.edit-details.private-confirmation.cancel`,`Cancel`)),/* @__PURE__ */ Spicetify.React.createElement(Spicetify.ReactComponent.ButtonPrimary,{onClick:()=>n(!0)},e))}function ot({action:e,answer:t,text:n}){return Spicetify.React.useEffect(()=>()=>t(!1),[]),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},n),/* @__PURE__ */ Spicetify.React.createElement(N,{action:e,onChoose:t}))}function st({answer:e,text:t,versions:i}){let o=i.map(({uid:e})=>e),[s,c]=Spicetify.React.useState(o),l=s.length==o.length;Spicetify.React.useEffect(()=>()=>e(null),[]);let u=(e,t)=>c(t?[...s,e]:s.filter(t=>t!=e));return/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},t),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-actions`},/* @__PURE__ */ Spicetify.React.createElement(Spicetify.ReactComponent.ButtonTertiary,{buttonSize:`sm`,onClick:()=>c(l?[]:o)},l?n().deselectAll:r(`keyboard.shortcuts.description.selectAll`,`Select all`))),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-list`},i.map(({album:e,name:t,position:n,uid:r})=>/* @__PURE__ */ Spicetify.React.createElement(`label`,{key:r,className:`att-row`},/* @__PURE__ */ Spicetify.React.createElement(j,{images:e?.images}),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-text`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},t),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},e?.name,` · #`,n)),/* @__PURE__ */ Spicetify.React.createElement(`input`,{type:`checkbox`,className:`att-pick`,checked:s.includes(r),onChange:e=>u(r,e.target.checked)})))),/* @__PURE__ */ Spicetify.React.createElement(N,{action:s.length?n().replace:a(),onChoose:t=>e(t?i.filter(({uid:e})=>s.includes(e)):null)}))}function P(e,t){return M?.(),new Promise(n=>{M=()=>n(e),setTimeout(()=>Spicetify.PopupModal.display({title:r(`duplicate.tracks.alreadyAdded`,`Already added`),content:t(n)}))})}function ct(e,t){return P(!1,n=>/* @__PURE__ */ Spicetify.React.createElement(ot,{action:t,answer:n,text:e}))}function F(e,t){return P(null,r=>/* @__PURE__ */ Spicetify.React.createElement(st,{answer:r,text:n().pickVersions(e),versions:t}))}let I=/* @__PURE__ */ new Map,L=/* @__PURE__ */ new Map;function R(e,t){let n=t.map(t=>`${e} ${t}`);return n.forEach(e=>I.set(e,Date.now())),()=>n.forEach(e=>I.delete(e))}function lt(e,t){return Date.now()-(I.get(`${e} ${t}`)??0)<1e4}function z(e){let t=new D;return e.forEach(e=>t.add(e.uri,C(e))),t}async function B(e,t){await ae(t);let n=z(e);return t.filter(e=>n.hasOtherVersion(e,w(e)))}function V(e,t,n){if(!c().replace)return[];let r=z(e),i=n.map(e=>({by:e,others:r.versionsOf(e,w(e))}));return e.flatMap((e,n)=>{let r=i.find(({others:t})=>t.includes(e.uri))?.by;return r&&!t.includes(e.uri)?[{...e,by:r,position:n+1}]:[]})}function H(e){return e.length>new Set(e.map(({by:e})=>e)).size}function U(e,t){t.forEach(({by:n})=>L.set(`${e} ${n}`,t.filter(e=>e.by==n)))}function ut(e,t){return t.flatMap(t=>{let n=L.get(`${e} ${t}`)??[];return L.delete(`${e} ${t}`),n})}function dt(e,t){t.forEach(t=>{I.delete(`${e} ${t}`),L.delete(`${e} ${t}`)})}async function W(e,t){if(!c().duplicates)return t;try{let r=Spicetify.Platform.PlaylistAPI,i=t.filter(t=>u(t)&&!lt(e,t));if(!i.length)return t;let{items:o}=await r.getContents(e),s=await B(o,i);if(!s.length)return t;let{name:c}=await r.getMetadata(e),l=V(o,t,s),d=H(l)?await F(c,l):await ct(n().alreadyIn(s.length,c),l.length?n().replace:a())&&l;return d?(U(e,d),t):(Spicetify.showNotification(n().notAdded(c)),t.filter(e=>!s.includes(e)))}catch{return t}}let G=Promise.resolve();async function en(e,t,n){let r=await B(t,n);if(!r.length)return n;let i=V(t,n,r),a=n.filter(e=>!r.includes(e));if(H(i)){let t=await F(e.name,i);return t?(U(e.uri,t),n):a}return ue(`${e.uri} ${r}`)?(U(e.uri,i),n):(f(e.name,i.length>0),a)}function K(e,t,{checkVersions:r,top:i}){return G=G.then(async()=>{try{let a=Spicetify.Platform.PlaylistAPI,{items:o}=await a.getContents(e.uri),s=r&&c().duplicates?await en(e,o,t):t,l=o.filter(e=>s.includes(e.uri));if(i||(s=s.filter(e=>!l.some(t=>t.uri==e))),!s.length)return;let u=R(e.uri,s);await a.add(e.uri,s,i?{before:`start`}:{after:`end`}).finally(u),i&&l.length&&await a.remove(e.uri,l.map(({uri:e,uid:t})=>({uri:e,uid:t}))).catch(()=>Spicetify.showNotification(n().couldNotRemoveCopy,!0)),v()?.uri==e.uri&&(s.forEach(e=>O.add(e,w(e))),A())}catch{Spicetify.showNotification(n().couldNotAdd(e.name),!0)}})}function q(e){e.preventDefault(),e.stopImmediatePropagation()}function tn(e){let t=e.target instanceof Element&&e.target.closest(`button[aria-checked="false"]`),r=t&&T(t);if(!t||!r)return;let a=c(),o=v();o?(q(e),O.has(r)?ce(t,e)||Spicetify.showNotification(n().couldNotOpenMenu,!0):K(o,[r],{checkVersions:!0,top:a.top})):a.duplicates&&O.hasOtherVersion(r,w(r))&&!ue(`liked ${r}`)&&(q(e),f(i()))}function nn(){window.addEventListener(`click`,tn,!0)}let J=`liked`,Y=[];function X(){return v()?.uri??(c().duplicates?J:null)}async function rn(e){return e==J?(await Spicetify.Platform.LibraryAPI?.getTracks?.({limit:2**53-1}))?.items??[]:(await Spicetify.Platform.PlaylistAPI.getContents(e)).items}async function Z(){let e=X();try{let t=e?await rn(e):[];if(X()!=e)return;O.clear(),t.forEach(e=>O.add(e.uri,C(e)))}catch{}A()}function Q(){Y.forEach(e=>e()),Y=[],O.clear();let e=X(),t=e==J?Spicetify.Platform.LibraryAPI:Spicetify.Platform.PlaylistAPI,n=e?t?.getEvents?.():null;if(n?.addListener){let t=(e,t,r)=>{let i=n.addListener(e,t,r);Y.push(typeof i==`function`?()=>i():()=>n.removeListener?.(e,t))};e==J?(t(`update`,()=>Z()),t(`operation_complete`,()=>Z())):e&&(t(`update`,()=>Z(),{uri:e}),t(`operation_complete`,t=>{t?.data?.uri&&t.data.uri!=e||Z()}))}A(),Z()}function an(){let e=Spicetify.Platform.PlaylistAPI,t=e.add.bind(e);e.add=async(r,i,a,...o)=>{let s=await W(r,i);if(i.length&&!s.length)return;let l=ut(r,s),u=c().inPlace?l.filter(({by:e},t)=>l.findIndex(t=>t.by==e)==t):[];await u.reduce(async(e,{by:n,uid:i})=>{await e,await t(r,[n],{before:{uid:i}},...o)},Promise.resolve(null));let d=s.filter(e=>!u.some(t=>t.by==e)),f=d.length||!u.length?await t(r,d,c().top&&(!a||a.after==`end`)?{before:`start`}:a,...o):null;return l.length&&await e.remove(r,l.map(({uid:e,uri:t})=>({uid:e,uri:t}))).catch(()=>Spicetify.showNotification(n().couldNotRemoveVersion,!0)),f}}async function on(e,t){return u(e)?t.reduce(async(t,n)=>{let r=await t;return d(n)&&!(await W(n,[e])).length?r:(R(n,[e]),[...r,n])},Promise.resolve([])):t}function sn(){let e=Spicetify.Platform.CurationAPI;if(!e?.curateItems)return;let t=e.curateItems.bind(e),n=async(e,n=[],i=[],...a)=>{let o=await on(e,n);if(n.length&&!o.length&&!i.length)return null;let{replace:s,top:l}=c(),f=(l||s)&&u(e)?o.filter(d):[],p=o.filter(e=>!f.includes(e)),m=v();m&&i.includes(m.uri)&&(O.delete(e),A());let h=null;return(!f.length||p.length||i.length)&&(h=await t(e,p,i,...a)),await f.reduce(async(t,n)=>{await t;let{name:i}=await Spicetify.Platform.PlaylistAPI.getMetadata(n).catch(()=>({name:r(`web-player.onboarding-checklist.task.spotify.create-playlist.example_playlist_name_1`,`Your playlist`)}));await K({uri:n,name:i},[e],{top:l})},Promise.resolve()),h};e.curateItems=(e,t=[],...r)=>n(e,t,...r).finally(()=>t.forEach(t=>dt(t,[e])))}function cn(){an(),sn()}function ln({totalLength:e}){return Number.isFinite(e)?r(`tracklist-header.songs-counter`,`${e} ${e==1?`song`:`songs`}`,e):r(`playlist`,`Playlist`)}function un({current:e,onSelect:t,playlist:n}){return/* @__PURE__ */ Spicetify.React.createElement(`button`,{type:`button`,className:`att-row`,"aria-current":e||void 0,onClick:t},/* @__PURE__ */ Spicetify.React.createElement(j,{images:n.images}),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-text`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},n.name),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},ln(n))),e&&/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-check`}))}function dn({failed:e,onPick:t,playlists:i,selected:a}){let[o,s]=Spicetify.React.useState(``),c=Spicetify.React.useRef(null);Spicetify.React.useEffect(()=>{requestAnimationFrame(()=>c.current?.focus())},[]);let l=o.trim().toLocaleLowerCase(),u=i.filter(e=>e.name.toLocaleLowerCase().includes(l)),d=e=>{Spicetify.PopupModal.hide(),t(e)},f=r(`contextmenu.find-playlist`,`Find a playlist`),p=``;return e?p=n().couldNotLoad:i.length?u.length||(p=r(`search.empty-results-title`,`No playlists found.`,o.trim())):p=n().noEditablePlaylist,/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},n().pickHint),/* @__PURE__ */ Spicetify.React.createElement(`input`,{ref:c,type:`search`,className:`att-search`,placeholder:f,"aria-label":f,value:o,onChange:e=>s(e.target.value),onKeyDown:e=>{e.key==`Enter`&&l&&u[0]&&d(u[0])}}),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-list`},u.map(e=>/* @__PURE__ */ Spicetify.React.createElement(un,{key:e.uri,current:e.uri==a,onSelect:()=>d(e),playlist:e}))),p&&/* @__PURE__ */ Spicetify.React.createElement(`p`,{className:`att-hint`},p))}async function er(e,t){let r=[],i=!1;try{r=await m()}catch{i=!0}Spicetify.PopupModal.display({title:n().targetTitle,content:/* @__PURE__ */ Spicetify.React.createElement(dn,{failed:i,onPick:e,playlists:r,selected:t})})}let tr=[`button`,`top`,`duplicates`,`replace`,`inPlace`];function $(e){y(e),Q()}function nr(e){setTimeout(e)}function rr(){let e=e=>{$(e),nr(or)};nr(()=>er(e,_()?.uri))}function ir(e,{duplicates:t,replace:n}){return e==`inPlace`?!t||!n:e==`replace`&&!t}function ar(){let[e,t]=Spicetify.React.useState(c),a=(e,n)=>{l(e,n),t(c()),Q()};return/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-picker`},/* @__PURE__ */ Spicetify.React.createElement(`button`,{type:`button`,className:`att-row`,disabled:!e.button,onClick:rr},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-text`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},n().targetTitle),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},_()?.name??i())),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},r(`concerts.location.change`,`Change`))),/* @__PURE__ */ Spicetify.React.createElement(`div`,{className:`att-options`},tr.map(t=>/* @__PURE__ */ Spicetify.React.createElement(`div`,{key:t,className:`att-option`},/* @__PURE__ */ Spicetify.React.createElement(`label`,{className:`att-text`,htmlFor:`att-${t}`},/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-name`},n().options[t].name),/* @__PURE__ */ Spicetify.React.createElement(`span`,{className:`att-detail`},n().options[t].detail)),/* @__PURE__ */ Spicetify.React.createElement(Spicetify.ReactComponent.Toggle,{id:`att-${t}`,value:e[t],disabled:ir(t,e),onSelected:e=>a(t,e)})))))}function or(){Spicetify.PopupModal.display({title:`Playlist Tools`,content:/* @__PURE__ */ Spicetify.React.createElement(ar,null)})}async function sr([e]){if(_()?.uri==e)return $(null);try{let t=await Spicetify.Platform.PlaylistAPI.getMetadata(e);if(!(t.canAdd??t.isOwnedBySelf)){Spicetify.showNotification(n().cannotAdd,!0);return}$({uri:e,name:t.name})}catch{Spicetify.showNotification(r(`error.not_found.title.playlist`,`Could not read this playlist`),!0)}}function cr(){new Spicetify.Menu.Item(`Playlist Tools`,!1,or).register();let e=new Spicetify.ContextMenu.Item(n().use,sr,t=>!c().button||t.length!=1||!d(t[0])?!1:(e.name=_()?.uri==t[0]?n().stopUsing:n().use,!0));e.register()}var lr=`button[aria-checked="false"]:is([data-add-to-top="added"], [data-add-to-top="duplicate"]) {
  opacity: 1;
  position: relative;
}

button:is([data-add-to-top="added"], [data-add-to-top="duplicate"]) > * {
  visibility: hidden;
}

button:is([data-add-to-top="added"], [data-add-to-top="duplicate"]):after {
  content: "";
  background-color: var(--spice-button);
  position: absolute;
  inset: 0;
}

button[data-add-to-top="duplicate"]:after {
  background-color: var(--spice-subtext);
}

button[data-add-to-top="added"]:after, button[data-add-to-top="duplicate"]:after, .att-check {
  mask: var(--att-tick) center / 1rem no-repeat;
}

.att-picker, .att-list, .att-options, .att-text {
  flex-direction: column;
  display: flex;
}

.att-picker {
  gap: .75rem;
}

.att-options {
  gap: 1rem;
}

.att-text {
  flex: 1;
  min-width: 0;
}

.att-list {
  gap: 1rem;
  max-height: 50vh;
  overflow-y: auto;
}

.att-row, .att-option, .att-actions {
  flex-shrink: 0;
  align-items: center;
  gap: .75rem;
  display: flex;
}

.att-actions {
  justify-content: flex-end;
}

.att-row {
  color: inherit;
  text-align: left;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: .25rem;
}

.att-row:hover {
  opacity: .7;
}

.att-row:disabled {
  opacity: .4;
  pointer-events: none;
}

.att-row[aria-current] .att-name {
  color: var(--spice-button);
}

.att-row :is(.att-name, .att-detail) {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.att-hint, .att-detail {
  color: var(--spice-subtext);
  font-size: .875rem;
}

.att-search {
  text-align: center;
  background: var(--spice-card);
  height: 2.5rem;
  color: inherit;
  border: 0;
  border-radius: .25rem;
}

.att-cover {
  background: var(--spice-card);
  height: 3rem;
  color: var(--spice-subtext);
  border-radius: .25rem;
  flex: 0 0 3rem;
  place-items: center;
  display: grid;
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

.att-check {
  background-color: var(--spice-button);
  flex: 0 0 1rem;
  height: 1rem;
}

.att-pick {
  accent-color: var(--spice-button);
}
`;let ur=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
    <path fill-rule="evenodd" d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM3.5 8.2l1.2-1.2 2.1 2.1 4.5-4.5 1.2 1.2-5.7 5.7z"/>
</svg>
`)}")`;function dr(){document.documentElement.style.setProperty(`--att-tick`,ur);let e=document.createElement(`style`);e.textContent=lr,document.head.append(e)}function ei(){return typeof Spicetify<`u`&&!!(Spicetify.Platform?.PlaylistAPI&&Spicetify.Platform?.RootlistAPI&&Spicetify.Platform?.LocalStorageAPI&&Spicetify.React&&Spicetify.ContextMenu&&Spicetify.Menu&&Spicetify.PopupModal&&Spicetify.LocalStorage&&Spicetify.showNotification)}function ti(){ei()?(cn(),nn(),dr(),rt(),re().finally(Q),cr()):setTimeout(ti,100)}ti()})();