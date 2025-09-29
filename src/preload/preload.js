import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Ollama methods
  ollamaGenerate: (prompt, model, options) => 
    ipcRenderer.invoke('ollama-generate', prompt, model, options),
  
  ollamaChat: (messages, model, options) => 
    ipcRenderer.invoke('ollama-chat', messages, model, options),
  
  ollamaListModels: () => 
    ipcRenderer.invoke('ollama-list-models'),

  // File operations
  fileSave: (filePath, content) => 
    ipcRenderer.invoke('file-save', filePath, content),
  
  fileOpen: (filePath) => 
    ipcRenderer.invoke('file-open', filePath),

  // System operations
  openExternal: (url) => 
    ipcRenderer.invoke('open-external', url),

  // Dialog methods
  showSaveDialog: (options) => 
    ipcRenderer.invoke('show-save-dialog', options),
  
  showOpenDialog: (options) => 
    ipcRenderer.invoke('show-open-dialog', options)
});
