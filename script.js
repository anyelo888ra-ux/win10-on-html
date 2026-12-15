let ignoreNextDesktopClick=false;
// ==========================================
// CAPTURA DE ELEMENTOS DEL SISTEMA
// ==========================================
const desktop = document.getElementById('desktop');
const customMenu = document.getElementById('custom-menu');
const refreshBtn = document.getElementById('refresh-btn');
const startWinBtn = document.getElementById('start-win-btn');
const startMenu = document.getElementById('start-menu');
const powerBtn = document.getElementById('power-btn');
const shortcuts = document.querySelectorAll('.shortcut');

// Elementos de Ventana: Este Equipo
const pcIcon = document.getElementById('pc-icon');
const winWindow = document.getElementById('win-window');
const closeWinBtn = document.getElementById('close-win-btn');

// Elementos de Ventana: Bloc de Notas
const notepadWindow = document.getElementById('notepad-window');
const closeNotepadBtn = document.getElementById('close-notepad-btn');
// Capturamos el botón físico dentro del menú de inicio
const notepadAppBtn = Array.from(document.querySelectorAll('.app-item')).find(el => el.textContent.includes('Bloc de notas'));

// ==========================================
// INTERACCIONES DEL ESCRITORIO Y MENÚS
// ==========================================

desktop.addEventListener('contextmenu', function(e) {
  e.preventDefault();
  customMenu.style.top = `${e.clientY}px`;
  customMenu.style.left = `${e.clientX}px`;
  customMenu.style.display = 'block';
  startMenu.style.display = 'none';
});

refreshBtn.addEventListener('click', function() {
  desktop.style.opacity = '0.5';
  setTimeout(() => { desktop.style.opacity = '1'; }, 100);
  customMenu.style.display = 'none';
});

startWinBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  customMenu.style.display = 'none';
  startMenu.style.display = startMenu.style.display === 'flex' ? 'none' : 'flex';
});

shortcuts.forEach(shortcut => {
  shortcut.addEventListener('click', function(e) {
    e.stopPropagation();
    shortcuts.forEach(s => s.classList.remove('selected'));
    this.classList.add('selected');
  });
});

document.addEventListener('click', function(e) {
  if (!customMenu.contains(e.target)) customMenu.style.display = 'none';
  if (!startMenu.contains(e.target) && e.target !== startWinBtn) startMenu.style.display = 'none';
  if (!e.target.closest('.shortcut') && !ignoreNextDesktopClick) shortcuts.forEach(s => s.classList.remove('selected'));
  if(ignoreNextDesktopClick) ignoreNextDesktopClick=false;
});

// ==========================================
// ACCIONES PARA ABRIR Y CERRAR APLICACIONES
// ==========================================

// Control de "Este equipo"
pcIcon.addEventListener('dblclick', function(e) {
  e.stopPropagation();
  winWindow.style.display = 'flex';
  llevarAlFrente(winWindow);
});
closeWinBtn.addEventListener('click', function() {
  winWindow.style.display = 'none';
});

// Control de "Bloc de notas"
if(notepadAppBtn) {
  notepadAppBtn.style.cursor = 'default';
  notepadAppBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    notepadWindow.style.display = 'flex';
    startMenu.style.display = 'none'; // Cierra el menú al abrir la app
    llevarAlFrente(notepadWindow);
  });
}
closeNotepadBtn.addEventListener('click', function() {
  notepadWindow.style.display = 'none';
});

// Función auxiliar para que la ventana en la que haces clic se ponga arriba de las demás
let zIndexActual = 9990;
function llevarAlFrente(ventana) {
  zIndexActual++;
  ventana.style.zIndex = zIndexActual;
}

document.querySelectorAll('.window').forEach(win => {
  win.addEventListener('mousedown', function() {
    llevarAlFrente(this);
  });
});

// ==========================================
// FUNCIÓN UNIVERSAL PARA ARRASTRAR VENTANAS
// ==========================================
let isDragging = false;
let startX, startY, initialLeft, initialTop, ventanaActiva;

document.querySelectorAll('.window-header').forEach(header => {
  header.addEventListener('mousedown', function(e) {
    if (e.target.classList.contains('control-btn')) return;
    
    isDragging = true;
    ventanaActiva = this.closest('.window');
    llevarAlFrente(ventanaActiva);
    
    startX = e.clientX;
    startY = e.clientY;
    initialLeft = ventanaActiva.offsetLeft;
    initialTop = ventanaActiva.offsetTop;
  });
});

document.addEventListener('mousemove', function(e) {
  if (!isDragging || !ventanaActiva) return;
  
  let newX = initialLeft + (e.clientX - startX);
  let newY = initialTop + (e.clientY - startY);
  
  if (newY < 0) newY = 0;
  
  ventanaActiva.style.left = `${newX}px`;
  ventanaActiva.style.top = `${newY}px`;
});

document.addEventListener('mouseup', function() {
  isDragging = false;
  ventanaActiva = null;
});

// ==========================================
// APAGADO SIMULADO
// ==========================================
powerBtn.addEventListener('click', function() {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0'; overlay.style.left = '0';
  overlay.style.width = '100vw'; overlay.style.height = '100vh';
  overlay.style.backgroundColor = 'black'; overlay.style.color = 'white';
  overlay.style.display = 'flex'; overlay.style.flexDirection = 'column';
  overlay.style.justifyContent = 'center'; overlay.style.alignItems = 'center';
  overlay.style.zIndex = '999999';
  overlay.style.fontSize = '24px';
  overlay.innerHTML = '<p>Apagando el equipo...</p>';
  document.body.appendChild(overlay);
  setTimeout(() => { location.reload(); }, 3000);
});
// ==========================================
// RELOJ DIGITAL EN TIEMPO REAL
// ==========================================
function actualizarReloj() {
  const elementoTiempo = document.getElementById('clock-time');
  const elementoFecha = document.getElementById('clock-date');
  if (!elementoTiempo || !elementoFecha) return;

  const ahora = new Date();

  // Obtener y formatear la hora (HH:MM)
  let horas = ahora.getHours();
  let minutos = ahora.getMinutes();
  let ampm = horas >= 12 ? ' PM' : ' AM';
  
  // Convertir a formato de 12 horas si prefieres, o dejarlo en 24:
  horas = horas % 12;
  horas = horas ? horas : 12; // el número '0' debería ser '12'
  minutos = minutos < 10 ? '0' + minutos : minutos;
  
  elementoTiempo.textContent = horas + ':' + minutos + ampm;

  // Obtener y formatear la fecha (DD/MM/AAAA)
  const dia = ahora.getDate();
  const mes = ahora.getMonth() + 1; // Los meses van de 0 a 11
  const anio = ahora.getFullYear();
  
  const diaFormateado = dia < 10 ? '0' + dia : dia;
  const mesFormateado = mes < 10 ? '0' + mes : mes;

  elementoFecha.textContent = `${diaFormateado}/${mesFormateado}/${anio}`;
}

// Ejecutar la función inmediatamente al cargar y luego cada 1 segundo
actualizarReloj();
setInterval(actualizarReloj, 1000);

/* ==========================================
   WINDOWS 10 WEB EDITION - APLICACIONES EXTRA
   El menú de clic derecho original se conserva.
========================================== */
const installedApps = new Set(JSON.parse(localStorage.getItem('win10-installed-apps') || '["notepad","browser","store","settings"]'));
function saveInstalledApps(){localStorage.setItem('win10-installed-apps',JSON.stringify([...installedApps]));}
function openApp(name){
 const win=document.querySelector('[data-app-window="'+name+'"]');
 if(!win)return;
 win.style.display='flex';win.style.transform='none';win.style.left='4%';win.style.top='6%';llevarAlFrente(win);startMenu.style.display='none';
}
document.querySelectorAll('[data-launch]').forEach(item=>item.addEventListener('click',()=>openApp(item.dataset.launch)));
/* Accesos directos del escritorio: doble clic para abrir la aplicación */
document.querySelectorAll('[data-desktop-launch]').forEach(item=>{
 item.addEventListener('dblclick',e=>{
  e.stopPropagation();
  const name=item.dataset.desktopLaunch;
  if(name==='notepad'){
   notepadWindow.style.display='flex';
   startMenu.style.display='none';
   llevarAlFrente(notepadWindow);
  }else openApp(name);
 });
});
document.querySelectorAll('[data-app-window] [data-close]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('.window').style.display='none'));
document.querySelectorAll('[data-app-window] [data-minimize]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('.window').style.display='none'));
document.querySelectorAll('[data-app-window] [data-maximize]').forEach(btn=>btn.addEventListener('click',()=>{
 const w=btn.closest('.window');const maximized=w.dataset.maximized==='yes';
 if(maximized){w.style.width='min(900px,92vw)';w.style.height='min(650px,82vh)';w.style.left='4%';w.style.top='6%';w.style.transform='none';w.dataset.maximized='no';}
 else{w.style.width='100vw';w.style.height='calc(100vh - 40px)';w.style.left='0';w.style.top='0';w.style.transform='none';w.dataset.maximized='yes';}
}));
/* Store: instalación local de apps de esta simulación */
function refreshStore(){
 document.querySelectorAll('[data-install]').forEach(btn=>{const id=btn.dataset.install;btn.textContent=installedApps.has(id)?'Instalado':'Instalar';btn.classList.toggle('installed',installedApps.has(id));});
}
refreshStore();
document.querySelectorAll('[data-install]').forEach(btn=>btn.addEventListener('click',()=>{
 const id=btn.dataset.install;
 if(installedApps.has(id)){document.getElementById('store-status').textContent='La aplicación ya está instalada.';return;}
 installedApps.add(id);saveInstalledApps();refreshStore();
 document.getElementById('store-status').textContent='Aplicación instalada en este Windows simulado.';
 const names={calculator:'🧮 Calculadora',paint:'🎨 Paint',notepad:'📝 Bloc de notas',settings:'⚙️ Configuración'};
 const menu=document.querySelector('.start-apps');
 if(!menu.querySelector('[data-launch="'+id+'"]')){const el=document.createElement('div');el.className='app-item';el.dataset.launch=id;el.textContent=names[id];el.addEventListener('click',()=>{if(id==='notepad'){notepadWindow.style.display='flex';llevarAlFrente(notepadWindow);startMenu.style.display='none';}else openApp(id);});menu.appendChild(el);}
}));
/* Google Chrome simulado: Google en iframe y página de inicio propia para Bing. */
const browserAddress=document.getElementById('browser-address');
const browserFrame=document.getElementById('browser-frame');
const browserFrameWrap=document.getElementById('browser-frame-wrap');
const chromeHome=document.getElementById('chrome-home');
const browserEngine=document.getElementById('browser-engine');
const chromeTabs=document.getElementById('chrome-tabs');
let chromePages=[{url:'',title:'Nueva pestaña',history:[],index:-1,engine:'google'}];
let activeChromeTab=0;
function activePage(){return chromePages[activeChromeTab];}
function showChromePage(){
 const page=activePage();
 browserAddress.value=page.url||'';
 browserEngine.value=page.engine;
 const onHome=!page.url;
 chromeHome.hidden=!onHome;
 browserFrameWrap.hidden=onHome;
 if(!onHome)browserFrame.src=page.url;
 document.querySelectorAll('[data-engine-home]').forEach(b=>b.classList.toggle('active',b.dataset.engineHome===page.engine));
 renderChromeTabs();
}
function renderChromeTabs(){
 chromeTabs.querySelectorAll('.chrome-tab').forEach(b=>b.remove());
 chromePages.forEach((page,i)=>{
  const tab=document.createElement('button');tab.className='chrome-tab'+(i===activeChromeTab?' active':'');
  tab.textContent=page.title||'Nueva pestaña';tab.title=page.url||'Nueva pestaña';
  tab.addEventListener('click',()=>{activeChromeTab=i;showChromePage();});
  chromeTabs.insertBefore(tab,document.getElementById('chrome-new-tab'));
 });
}
function setChromeHome(engine){
 const page=activePage();page.url='';page.title='Nueva pestaña';page.engine=engine||page.engine;
 showChromePage();
}
function openChromeUrl(url,title){
 const page=activePage();page.engine=browserEngine.value;
 page.history=page.history.slice(0,page.index+1);page.history.push(url);page.index=page.history.length-1;
 page.url=url;page.title=title||(()=>{try{return new URL(url).hostname;}catch{return 'Página';}})();
 showChromePage();
}
function searchChrome(raw){
 const value=String(raw||'').trim();if(!value)return;
 const engine=browserEngine.value;
 let url;
 if(/^https?:\/\//i.test(value))url=value;
 else if(/^[\w-]+\.[a-z]{2,}(\/.*)?$/i.test(value))url='https://'+value;
 else url=engine==='bing'?'https://bing.com/search?q='+encodeURIComponent(value):'https://www.google.com/search?igu=1&q='+encodeURIComponent(value);
 openChromeUrl(url,value.length>25?value.slice(0,25)+'…':value);
}
function navigateBrowser(){searchChrome(browserAddress.value);}
document.getElementById('browser-go').addEventListener('click',navigateBrowser);
browserAddress.addEventListener('keydown',e=>{if(e.key==='Enter')navigateBrowser();});
document.getElementById('chrome-home-go').addEventListener('click',()=>searchChrome(document.getElementById('chrome-home-search').value));
document.getElementById('chrome-home-search').addEventListener('keydown',e=>{if(e.key==='Enter')searchChrome(e.target.value);});
browserEngine.addEventListener('change',()=>{activePage().engine=browserEngine.value;document.querySelectorAll('[data-engine-home]').forEach(b=>b.classList.toggle('active',b.dataset.engineHome===browserEngine.value));});
document.querySelectorAll('[data-engine-home]').forEach(b=>b.addEventListener('click',()=>{browserEngine.value=b.dataset.engineHome;setChromeHome(b.dataset.engineHome);}));
document.querySelectorAll('[data-quick-url]').forEach(b=>b.addEventListener('click',()=>{
 const url=b.dataset.quickUrl;
 if(url.includes('bing.com')){browserEngine.value='bing';setChromeHome('bing');}
 else openChromeUrl(url);
}));
document.getElementById('browser-home').addEventListener('click',()=>setChromeHome(activePage().engine));
document.getElementById('browser-reload').addEventListener('click',()=>{if(activePage().url)browserFrame.src=activePage().url;else showChromePage();});
document.getElementById('browser-external').addEventListener('click',()=>{const url=activePage().url;if(url)window.open(url,'_blank','noopener');});
document.getElementById('browser-back').addEventListener('click',()=>{const p=activePage();if(p.index>0){p.index--;p.url=p.history[p.index];p.title='Página anterior';showChromePage();}});
document.getElementById('browser-forward').addEventListener('click',()=>{const p=activePage();if(p.index<p.history.length-1){p.index++;p.url=p.history[p.index];p.title='Página';showChromePage();}});
document.getElementById('chrome-new-tab').addEventListener('click',()=>{chromePages.push({url:'',title:'Nueva pestaña',history:[],index:-1,engine:'google'});activeChromeTab=chromePages.length-1;showChromePage();});
showChromePage();
/* Calculadora */
let calcValue='0',calcStored=null,calcOperator=null,calcFresh=false;
const calcDisplay=document.getElementById('calc-display');
function calcUpdate(){calcDisplay.value=calcValue;}
document.querySelectorAll('[data-calc]').forEach(btn=>btn.addEventListener('click',()=>{
 const key=btn.dataset.calc;
 if(key==='C'){calcValue='0';calcStored=null;calcOperator=null;calcFresh=false;}
 else if(key==='⌫'){calcValue=calcValue.length>1?calcValue.slice(0,-1):'0';}
 else if('0123456789.'.includes(key)){if(calcFresh){calcValue='0';calcFresh=false;}if(key==='.'&&!calcValue.includes('.'))calcValue+='.';else if(key!=='.')calcValue=calcValue==='0'?key:calcValue+key;}
 else if(key==='='){if(calcStored!==null&&calcOperator){const a=Number(calcStored),b=Number(calcValue);let r=calcOperator==='+'?a+b:calcOperator==='−'?a-b:calcOperator==='×'?a*b:b===0?NaN:a/b;calcValue=Number.isFinite(r)?String(Number(r.toFixed(8))):'Error';calcStored=null;calcOperator=null;calcFresh=true;}}
 else{calcStored=calcValue;calcOperator=key;calcFresh=true;}
 calcUpdate();
}));
/* Configuración de fondo */
document.querySelectorAll('[data-wallpaper]').forEach(btn=>btn.addEventListener('click',()=>{
 document.body.classList.remove('wallpaper-blue','wallpaper-dark');
 if(btn.dataset.wallpaper==='blue')document.body.classList.add('wallpaper-blue');
 if(btn.dataset.wallpaper==='dark')document.body.classList.add('wallpaper-dark');
 localStorage.setItem('win10-wallpaper',btn.dataset.wallpaper);
}));
const savedWallpaper=localStorage.getItem('win10-wallpaper');
if(savedWallpaper==='blue'||savedWallpaper==='dark')document.body.classList.add('wallpaper-'+savedWallpaper);
/* Paint Web: dibujo con mouse o táctil */
const paintCanvas=document.getElementById('paint-canvas'),paintCtx=paintCanvas.getContext('2d');
let painting=false;
function paintPoint(e){const r=paintCanvas.getBoundingClientRect();return{x:(e.clientX-r.left)*paintCanvas.width/r.width,y:(e.clientY-r.top)*paintCanvas.height/r.height};}
paintCanvas.addEventListener('pointerdown',e=>{painting=true;paintCanvas.setPointerCapture(e.pointerId);const p=paintPoint(e);paintCtx.beginPath();paintCtx.moveTo(p.x,p.y);});
paintCanvas.addEventListener('pointermove',e=>{if(!painting)return;const p=paintPoint(e);paintCtx.strokeStyle=document.getElementById('paint-color').value;paintCtx.lineWidth=Number(document.getElementById('paint-size').value);paintCtx.lineCap='round';paintCtx.lineJoin='round';paintCtx.lineTo(p.x,p.y);paintCtx.stroke();});
paintCanvas.addEventListener('pointerup',()=>painting=false);paintCanvas.addEventListener('pointercancel',()=>painting=false);
document.getElementById('paint-clear').addEventListener('click',()=>paintCtx.clearRect(0,0,paintCanvas.width,paintCanvas.height));
/* Bloc de notas: guardar el contenido automáticamente */
const noteArea=document.querySelector('.notepad-textarea');
if(noteArea){noteArea.value=localStorage.getItem('win10-notepad-text')||'';noteArea.addEventListener('input',()=>localStorage.setItem('win10-notepad-text',noteArea.value));}


/* ==========================================
   MENÚ NUEVO: archivos y carpetas del escritorio
   Los elementos se guardan localmente en este navegador.
========================================== */
const virtualDesktopItems=[];
const desktopIconArea=document.querySelector('.desktop-icons');
const newMenuTrigger=document.getElementById('new-menu-trigger');
document.querySelectorAll('[data-new-item]').forEach(option=>option.addEventListener('click',()=>{
 const type=option.dataset.newItem;
 customMenu.style.display='none';
 createVirtualDesktopItem(type);
}));
function safeFileName(value,fallback){
 const cleaned=String(value||'').trim().replace(/[\\/:*?"<>|]/g,'-').replace(/\s+/g,' ');
 return cleaned||fallback;
}
function makeDesktopIcon(type,name,content='',extra={}){
 const icon=document.createElement('div');
 icon.className='shortcut';
 icon.dataset.virtual=type;
 icon.dataset.virtualName=name;
 icon.dataset.virtualContent=content;
 if(extra.url)icon.dataset.virtualUrl=extra.url;
 const glyph={txt:'📄',image:'🖼️',bitmap:'▧',shortcut:'🌐',folder:'📁',zip:'🗜️'}[type]||'📄';
 const img=document.createElement('div');
 img.textContent=glyph;img.style.fontSize='34px';img.style.height='40px';img.style.lineHeight='40px';
 const label=document.createElement('span');label.textContent=name;
 icon.append(img,label);
 desktopIconArea.appendChild(icon);
 icon.addEventListener('click',e=>{
  e.stopPropagation();
  document.querySelectorAll('.shortcut').forEach(s=>s.classList.remove('selected'));
  icon.classList.add('selected');
 });
 icon.addEventListener('dblclick',e=>{
  e.stopPropagation();
  if(icon.dataset.virtual==='bat'){document.getElementById('bat-editor').value=icon.dataset.virtualContent||'';openApp('terminal');return;}
  if(type==='txt'){
   noteArea.value=icon.dataset.virtualContent||'';
   localStorage.setItem('win10-notepad-text',noteArea.value);
   notepadWindow.style.display='flex';llevarAlFrente(notepadWindow);
  }else if(type==='image'){
   downloadTextFile(name,icon.dataset.virtualContent||'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"></svg>','image/svg+xml');
  }else if(type==='shortcut'){
   window.open(icon.dataset.virtualUrl,'_blank','noopener');
  }else if(type==='folder'){
   const children=virtualDesktopItems.filter(x=>x.parent===name).map(x=>x.name);
   alert(children.length?'Contenido de '+name+':\\n'+children.join('\\n'):'La carpeta está vacía.');
  }else if(type==='zip'){
   downloadBlob(name,icon._zipBlob||createZip([{name:'LEEME.txt',data:'Archivo ZIP creado en Windows 10 Web Edition.'}]));
  }
 });
 return icon;
}
function createVirtualDesktopItem(type){
 if(type==='txt'){
  const name=safeFileName(prompt('Nombre del documento:','Nuevo documento.txt'),'Nuevo documento.txt');
  if(name===null)return;
  const filename=/\.txt$/i.test(name)?name:name+'.txt';
  const content=prompt('Contenido inicial del documento:','')??'';
  virtualDesktopItems.push({type,name:filename,data:content});
  makeDesktopIcon('txt',filename,content);
 }else if(type==='image'){
  const name=safeFileName(prompt('Nombre de la imagen SVG:','Nueva imagen.svg'),'Nueva imagen.svg');
  const filename=/\.svg$/i.test(name)?name:name+'.svg';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"><rect width="640" height="400" fill="#ffffff"/><text x="320" y="205" text-anchor="middle" font-family="Arial" font-size="28" fill="#0078d7">Nueva imagen</text></svg>';
  virtualDesktopItems.push({type,name:filename,data:svg});
  makeDesktopIcon('image',filename,svg);
 }else if(type==='shortcut'){
  const name=safeFileName(prompt('Nombre del acceso directo:','Mi acceso directo'),'Mi acceso directo');
  let url=(prompt('Dirección web (URL):','https://')||'').trim();
  if(!url)return;
  if(!/^https?:\/\//i.test(url))url='https://'+url;
  virtualDesktopItems.push({type,name,data:url});
  makeDesktopIcon('shortcut',name,'',{url});
 }else if(type==='folder'){
  const name=safeFileName(prompt('Nombre de la carpeta:','Nueva carpeta'),'Nueva carpeta');
  if(!name)return;
  virtualDesktopItems.push({type,name,data:''});
  makeDesktopIcon('folder',name,'');
 }else if(type==='zip'){
  const name=safeFileName(prompt('Nombre del archivo ZIP:','Nueva carpeta comprimida.zip'),'Nueva carpeta comprimida.zip');
  const filename=/\.zip$/i.test(name)?name:name+'.zip';
  const blob=createZip([]);
  const icon=makeDesktopIcon('zip',filename,'');icon._zipBlob=blob;
  virtualDesktopItems.push({type,name:filename,data:blob});
  downloadBlob(filename,blob);
 }
}
function createBlankBmp(width,height){
 const rowSize=Math.ceil(width*3/4)*4,dataSize=rowSize*height,buffer=new ArrayBuffer(54+dataSize),v=new DataView(buffer);
 v.setUint8(0,0x42);v.setUint8(1,0x4d);v.setUint32(2,54+dataSize,true);v.setUint32(10,54,true);
 v.setUint32(14,40,true);v.setInt32(18,width,true);v.setInt32(22,-height,true);v.setUint16(26,1,true);v.setUint16(28,24,true);v.setUint32(34,dataSize,true);
 const bytes=new Uint8Array(buffer);for(let y=0;y<height;y++)for(let x=0;x<width;x++){const p=54+y*rowSize+x*3;bytes[p]=255;bytes[p+1]=255;bytes[p+2]=255;}
 return buffer;
}
function downloadTextFile(name,content,mime='text/plain'){
 downloadBlob(name,new Blob([content],{type:mime+';charset=utf-8'}));
}
function downloadBlob(name,blob){
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
/* Generador ZIP sencillo (formato ZIP estándar, método "store", sin comprimir). */
function createZip(files){
 const encoder=new TextEncoder(),localParts=[],centralParts=[];let offset=0;
 const crcTable=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);t[n]=c>>>0;}return t;})();
 const crc32=bytes=>{let c=0xffffffff;for(const b of bytes)c=crcTable[(c^b)&255]^(c>>>8);return(c^0xffffffff)>>>0;};
 const u16=n=>[n&255,(n>>>8)&255],u32=n=>[n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255];
 for(const file of files){
  const name=encoder.encode(file.name),data=typeof file.data==='string'?encoder.encode(file.data):file.data instanceof Blob?new Uint8Array([]):new Uint8Array(file.data||[]),crc=crc32(data);
  const local=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...name,...data]);
  localParts.push(local);
  const central=new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset),...name]);
  centralParts.push(central);offset+=local.length;
 }
 const centralSize=centralParts.reduce((s,p)=>s+p.length,0);
 const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(centralSize),...u32(offset),...u16(0)]);
 return new Blob([...localParts,...centralParts,end],{type:'application/zip'});
}
document.getElementById('compress-selected-btn').addEventListener('click',()=>{
 const selected=[...document.querySelectorAll('.shortcut.selected[data-virtual]')];
 if(!selected.length){alert('Primero selecciona un archivo o carpeta del escritorio.');customMenu.style.display='none';return;}
 const files=selected.map(icon=>({name:icon.dataset.virtualName,data:icon._fileBytes||icon.dataset.virtualContent||icon.dataset.virtualUrl||''}));
 const name=safeFileName(prompt('Nombre del ZIP:','Archivos comprimidos.zip'),'Archivos comprimidos.zip');
 if(!name){customMenu.style.display='none';return;}
 const filename=/\.zip$/i.test(name)?name:name+'.zip';
 const blob=createZip(files);const zipIcon=makeDesktopIcon('zip',filename,'');zipIcon._zipBlob=blob;
 virtualDesktopItems.push({type:'zip',name:filename,data:blob});
 downloadBlob(filename,blob);customMenu.style.display='none';
});


/* Escritorio: selección azul transparente y arrastre de accesos directos */
const selectionBox=document.createElement('div');selectionBox.className='desktop-selection-box';selectionBox.hidden=true;desktop.appendChild(selectionBox);
let selecting=false,selectOrigin=null,movingIcon=null,moveOrigin=null,iconOrigin=null,dragMoved=false;
function desktopCoords(e){const r=desktop.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function rectsOverlap(a,b){return a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;}
desktop.addEventListener('pointerdown',e=>{
 if(e.button!==0||e.target.closest('.shortcut,.window,#taskbar,#custom-menu,#start-menu'))return;
 selecting=true;dragMoved=false;selectOrigin=desktopCoords(e);selectionBox.hidden=false;
 selectionBox.style.left=selectOrigin.x+'px';selectionBox.style.top=selectOrigin.y+'px';selectionBox.style.width='0';selectionBox.style.height='0';
 document.querySelectorAll('.desktop-icons .shortcut').forEach(x=>x.classList.remove('selected'));
});
document.querySelectorAll('.desktop-icons .shortcut').forEach(icon=>icon.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;movingIcon=icon;moveOrigin={x:e.clientX,y:e.clientY};
 const a=icon.getBoundingClientRect(),b=desktop.getBoundingClientRect();iconOrigin={x:a.left-b.left,y:a.top-b.top};
}));
document.addEventListener('pointermove',e=>{
 if(selecting&&selectOrigin){
  const p=desktopCoords(e),l=Math.min(p.x,selectOrigin.x),t=Math.min(p.y,selectOrigin.y),w=Math.abs(p.x-selectOrigin.x),h=Math.abs(p.y-selectOrigin.y);
  selectionBox.style.left=l+'px';selectionBox.style.top=t+'px';selectionBox.style.width=w+'px';selectionBox.style.height=h+'px';
  if(w>3||h>3)dragMoved=true;
  const box={left:l,top:t,right:l+w,bottom:t+h},d=desktop.getBoundingClientRect();
  document.querySelectorAll('.desktop-icons .shortcut').forEach(icon=>{const r=icon.getBoundingClientRect();icon.classList.toggle('selected',rectsOverlap(box,{left:r.left-d.left,top:r.top-d.top,right:r.right-d.left,bottom:r.bottom-d.top}));});
 }
 if(movingIcon&&moveOrigin&&iconOrigin){
  const dx=e.clientX-moveOrigin.x,dy=e.clientY-moveOrigin.y;
  if(Math.abs(dx)+Math.abs(dy)>4)dragMoved=true;
  if(dragMoved){movingIcon.style.position='absolute';movingIcon.style.left=Math.max(0,Math.min(desktop.clientWidth-movingIcon.offsetWidth,iconOrigin.x+dx))+'px';movingIcon.style.top=Math.max(0,Math.min(desktop.clientHeight-movingIcon.offsetHeight,iconOrigin.y+dy))+'px';movingIcon.classList.add('dragging');}
 }
});
document.addEventListener('pointerup',()=>{
 if(selecting){selecting=false;selectionBox.hidden=true;if(dragMoved)ignoreNextDesktopClick=true;}
 if(movingIcon){movingIcon.classList.remove('dragging');movingIcon=null;moveOrigin=null;iconOrigin=null;}
});

/* OS Lab: AuraOS y Win12 dentro de un visor web */
let activeOsUrl='';const osFrame=document.getElementById('os-frame'),osEmpty=document.getElementById('os-empty');
document.querySelectorAll('[data-os-url]').forEach(btn=>btn.addEventListener('click',()=>{
 activeOsUrl=btn.dataset.osUrl;document.getElementById('os-current-name').textContent=btn.querySelector('b').textContent;
 osFrame.src=activeOsUrl;osFrame.style.display='block';osEmpty.style.display='none';
}));
document.getElementById('os-open-external').addEventListener('click',()=>{if(activeOsUrl)window.open(activeOsUrl,'_blank','noopener');});
document.getElementById('os-stop').addEventListener('click',()=>{osFrame.src='about:blank';osFrame.style.display='none';osEmpty.style.display='grid';document.getElementById('os-current-name').textContent='Visor apagado';activeOsUrl='';});

/* Terminal con intérprete BAT limitado: nunca usa eval ni ejecuta archivos del sistema */
const termOut=document.getElementById('terminal-output'),termInput=document.getElementById('terminal-input');
function termPrint(s=''){termOut.textContent+=(termOut.textContent?'\\n':'')+s;termOut.scrollTop=termOut.scrollHeight;}
function safeBat(source){String(source).split(/\\r?\\n/).forEach(line=>{const x=line.trim();if(!x||x.startsWith('@')||x.startsWith('::')||/^rem\\s/i.test(x))return;safeBatCommand(x);});}
function safeBatCommand(line){
 const cmd=(line.trim().split(/\\s+/)[0]||'').toLowerCase(),arg=line.trim().slice(cmd.length).trim();
 if(cmd==='echo')termPrint(arg.toLowerCase()==='off'?'':arg);
 else if(cmd==='cls'||cmd==='clear')termOut.textContent='';
 else if(cmd==='help')termPrint('Comandos: ECHO, CLS, DIR, VER, TITLE, COLOR, PAUSE, HELP');
 else if(cmd==='ver')termPrint('Windows Web Edition [simulación]');
 else if(cmd==='dir')termPrint('Directorio simulado: Desktop, Documents, Pictures, Apps');
 else if(cmd==='title')termPrint('Título simulado: '+arg);
 else if(cmd==='color')termPrint('COLOR solo cambia texto de ejemplo en esta terminal.');
 else if(cmd==='pause')termPrint('PAUSE omitido en el simulador.');
 else if(cmd==='exit')termPrint('Script finalizado.');
 else termPrint('Comando no disponible en el sandbox: '+cmd);
}
function runTerminalLine(){const line=termInput.value.trim();if(!line)return;termPrint('C:\\Users\\User> '+line);safeBatCommand(line);termInput.value='';}
document.getElementById('terminal-run').addEventListener('click',runTerminalLine);
termInput.addEventListener('keydown',e=>{if(e.key==='Enter')runTerminalLine();});
document.getElementById('terminal-run-bat').addEventListener('click',()=>safeBat(document.getElementById('bat-editor').value));
document.getElementById('terminal-clear').addEventListener('click',()=>termOut.textContent='');
/* Crear archivos .BAT de ejemplo y abrirlos en el intérprete seguro */
const batOption=document.querySelector('[data-new-item="bat"]');
if(batOption)batOption.addEventListener('click',()=>{
 const filename=(prompt('Nombre del script BAT:','Nuevo script.bat')||'').trim();if(!filename)return;
 const content=prompt('Contenido BAT (comandos simulados):','@echo off\\necho Hola\\nver\\ndir')||'';
 const fileName=/\\.bat$/i.test(filename)?filename:filename+'.bat';
 const icon=makeDesktopIcon('txt',fileName,content);
 icon.dataset.virtual='bat';
 icon.addEventListener('dblclick',()=>{document.getElementById('bat-editor').value=content;openApp('terminal');});
});

/* Malware Lab visual: patrón GDI inventado y cursor falso local */
const gdiStage=document.getElementById('gdi-stage'),gdiCanvas=document.getElementById('gdi-canvas'),gdiCtx=gdiCanvas.getContext('2d'),fakeCursor=document.getElementById('fake-cursor');
let gdiTimer=null,gdiCount=0,gdiAudio=null;
function drawGdi(){const w=gdiCanvas.width,h=gdiCanvas.height;fakeCursor.style.left=((Math.sin(gdiCount*.055)*.42+.5)*gdiStage.clientWidth)+'px';fakeCursor.style.top=((Math.cos(gdiCount*.043)*.42+.5)*gdiStage.clientHeight)+'px';gdiCtx.fillStyle='rgba(5,9,22,.22)';gdiCtx.fillRect(0,0,w,h);
 for(let i=0;i<14;i++){const x=(Math.sin(gdiCount*.035+i*2.1)*.5+.5)*w,y=(Math.cos(gdiCount*.027+i*1.7)*.5+.5)*h;gdiCtx.strokeStyle='hsl('+((gdiCount*3+i*27)%360)+' 95% 62%)';gdiCtx.lineWidth=2;gdiCtx.strokeRect(x,y,35+(i*17)%130,24+(i*13)%85);}gdiCount++;}
function demoBeep(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!gdiAudio)gdiAudio=new AC();const o=gdiAudio.createOscillator(),g=gdiAudio.createGain();o.frequency.value=440+(gdiCount%4)*65;g.gain.value=.025;o.connect(g);g.connect(gdiAudio.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,gdiAudio.currentTime+.08);o.stop(gdiAudio.currentTime+.09);}catch{}}
document.getElementById('gdi-start').addEventListener('click',()=>{if(gdiTimer)return;fakeCursor.classList.add('active');document.getElementById('gdi-stage-label').textContent='Efecto ficticio activo · pulsa Detener para restaurar';gdiTimer=setInterval(()=>{drawGdi();if(document.getElementById('gdi-sound').checked&&gdiCount%20===0)demoBeep();},75);});
document.getElementById('gdi-stop').addEventListener('click',()=>{if(gdiTimer)clearInterval(gdiTimer);gdiTimer=null;fakeCursor.classList.remove('active');gdiCtx.clearRect(0,0,gdiCanvas.width,gdiCanvas.height);document.getElementById('gdi-stage-label').textContent='Demo detenida · cursor falso limitado a este panel';});
gdiStage.addEventListener('pointermove',e=>{const r=gdiStage.getBoundingClientRect();fakeCursor.style.left=(e.clientX-r.left)+'px';fakeCursor.style.top=(e.clientY-r.top)+'px';});
