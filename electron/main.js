const {app,BrowserWindow,session,Menu}=require('electron');
const serve=require('../server');
let win;
if(!app.requestSingleInstanceLock())app.quit();
else app.whenReady().then(()=>{
  Menu.setApplicationMenu(null);
  app.setAppUserModelId('com.focusx.app');
  session.defaultSession.setPermissionRequestHandler((w,p,cb)=>cb(['notifications','fullscreen'].includes(p)));
  serve(url=>{
    win=new BrowserWindow({width:1200,height:800,backgroundColor:'#000000',title:'FOCUSX',
      webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,backgroundThrottling:false}});
    win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
    win.webContents.on('will-navigate',e=>e.preventDefault());
    win.loadURL(url);
  });
});
app.on('second-instance',()=>{if(win){win.restore();win.focus()}});
app.on('window-all-closed',()=>app.quit());
