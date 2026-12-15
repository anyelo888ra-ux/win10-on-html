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
  if (!e.target.closest('.shortcut')) shortcuts.forEach(s => s.classList.remove('selected'));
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
/* Navegador: Google con parámetro igu y alternativa de pestaña externa */
const browserAddress=document.getElementById('browser-address'),browserFrame=document.getElementById('browser-frame');
function navigateBrowser(){
 let value=browserAddress.value.trim();if(!value)return;
 if(!/^https?:\/\//i.test(value)){value=value.includes('.')?'https://'+value:'https://www.google.com/search?igu=1&q='+encodeURIComponent(value);}
 browserAddress.value=value;browserFrame.src=value;
}
document.getElementById('browser-go').addEventListener('click',navigateBrowser);
browserAddress.addEventListener('keydown',e=>{if(e.key==='Enter')navigateBrowser();});
document.getElementById('browser-reload').addEventListener('click',()=>{try{browserFrame.contentWindow.location.reload();}catch{browserFrame.src=browserFrame.src;}});
document.getElementById('browser-external').addEventListener('click',()=>window.open(browserAddress.value,'_blank','noopener'));
document.getElementById('browser-back').addEventListener('click',()=>{try{browserFrame.contentWindow.history.back();}catch{}});
document.getElementById('browser-forward').addEventListener('click',()=>{try{browserFrame.contentWindow.history.forward();}catch{}});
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
