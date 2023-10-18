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
        width: 1600,
        height: 900,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    });

    ipcMain.on('button-click', (event, button) => {
        if(button == -1)
            win.setBrowserView(null);
        else {
            win.setBrowserView(createBrowserView(win, button));
        }
    });

    win.loadFile('index.html');
}

const createBrowserView = (win, button) => {
    const url = buttonUrls[button];
    const view = new BrowserView();
    view.setBounds({ x: 20, y: 20, width: win.getSize()[0] - 40, height: win.getSize()[1] - 260 });
    view.webContents.loadURL(url);
    return view;
}

app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    });
});

app.on('window-all-closed', () => {
    if(process.platform !== 'darwin') app.quit();
});