import { app, BrowserWindow, ipcMain, shell } from 'electron';
import { fileURLToPath } from 'url';
import path from 'path';
import MenuBuilder from './menu.js';
import OllamaBridge from './ollama-bridge.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

class CodeCraftApp {
  constructor() {
    this.mainWindow = null;
    this.ollamaBridge = new OllamaBridge();
    this.setupApp();
  }

  setupApp() {
    app.whenReady().then(() => this.createWindow());
    
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') app.quit();
    });
    
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) this.createWindow();
    });
  }

  createWindow() {
    this.mainWindow = new BrowserWindow({
      width: 1400,
      height: 900,
      minWidth: 1200,
      minHeight: 800,
      show: false,
      titleBarStyle: 'hiddenInset',
      trafficLightPosition: { x: 16, y: 16 },
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, '../preload/preload.js'),
        webSecurity: false
      },
      backgroundColor: '#0a0a0f',
      icon: path.join(__dirname, '../../resources/icon.png')
    });

    // Load the app
    if (process.env.NODE_ENV === 'development') {
      this.mainWindow.loadURL('http://localhost:3000');
      this.mainWindow.webContents.openDevTools();
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    }

    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow.show();
    });

    // Setup menu
    const menuBuilder = new MenuBuilder(this.mainWindow);
    menuBuilder.buildMenu();

    // Setup IPC handlers
    this.setupIpcHandlers();
  }

  setupIpcHandlers() {
    // Ollama communication
    ipcMain.handle('ollama-generate', async (_, prompt, model, options) => {
      return await this.ollamaBridge.generateCode(prompt, model, options);
    });

    ipcMain.handle('ollama-chat', async (_, messages, model, options) => {
      return await this.ollamaBridge.chat(messages, model, options);
    });

    ipcMain.handle('ollama-list-models', async () => {
      return await this.ollamaBridge.listModels();
    });

    // File operations
    ipcMain.handle('file-save', async (_, filePath, content) => {
      const fs = await import('fs/promises');
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, content, 'utf8');
      return true;
    });

    ipcMain.handle('file-open', async (_, filePath) => {
      const fs = await import('fs/promises');
      return await fs.readFile(filePath, 'utf8');
    });

    // System operations
    ipcMain.handle('open-external', async (_, url) => {
      await shell.openExternal(url);
    });
  }
}

new CodeCraftApp();
