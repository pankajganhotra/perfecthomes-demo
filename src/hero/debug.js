import {createScene} from './scene.js';
const p=new URLSearchParams(location.search);
const c=document.getElementById('c');
const s=createScene(c,{mobile:p.has('m')});
s.setTime(+p.get('t')||17.5);
s.state.u=+p.get('u')||0; s.state.shift=+p.get('s')||0;
if(p.get('h')==='0')s.house.visible=false;
s.render(); s.render();
window.__done=true;
