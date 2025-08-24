const {contextBridge,ipcRenderer}= require("electron");

contextBridge.exponseInMainWorld("electronAPI",{
    closeApp:()=>ipcRenderer.send("close-app")
});