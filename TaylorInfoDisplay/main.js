const {app, BrowserWindow, ipcMain, BrowserView} = require('electron');
const path = require('node:path');

const buttonUrls = [
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/index.dot',
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/index.dot',
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/index.dot',
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/index.dot',
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/index.dot',
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/index.dot'
];

const createWindow = () => {
    const win = new BrowserWindow({
        minWidth: 1280,
        minHeight: 720,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        },
        fullscreen: true,
        movable: false,
        resizable: false,
        kiosk: true,
        autoHideMenuBar: true,
        alwaysOnTop: false
    });

    ipcMain.on('button-click', (event, button) => {
        if(button == -1) {
            win.setBrowserView(null);
            currentView = new BrowserView();
        } else {
            updateBrowserView(win, button);
        }
    });

    win.loadFile('index.html');
    return win;
}

var currentView = null;

const padding = 50, bottomPadding = 200;

const updateBrowserView = (win, button) => {
    const url = buttonUrls[button];
    currentView.setBounds({ x: padding, y: padding, width: win.getSize()[0] - 2*padding, height: win.getSize()[1] - bottomPadding });
    currentView.webContents.loadURL(url).then(() => {
        win.setBrowserView(currentView);
    });
}

app.whenReady().then(() => {
    currentView = new BrowserView();
    const win = createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    });
});

app.on('window-all-closed', () => {
    if(process.platform !== 'darwin') app.quit();
});