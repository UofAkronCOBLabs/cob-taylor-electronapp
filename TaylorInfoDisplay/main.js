const {app, BrowserWindow, ipcMain, BrowserView} = require('electron');
const { clear } = require('node:console');
const path = require('node:path');

if (require('electron-squirrel-startup')) app.quit();

const buttonUrls = [
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/index.dot',
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/about/',
    'https://www.uakron.edu/cba/centers-and-institutes/taylor/facilities/',

    'https://www.uakron.edu/cba/about-us/advisory-boards/taylor-institute.dot',
    'https://www.uakron.edu/cba/about-us/directory/marketing.dot',
    'https://www.uakron.edu/cba/departments/marketing/marketing-programs.dot'
];

const viewPrefs = {
    sandbox: true,
    disableDialogs: true,
    webPreferences: {
        preload: path.join(__dirname, 'browser-preload.js')
    }
}

const createWindow = () => {
    const win = new BrowserWindow({ 
        minWidth: 600,
        minHeight: 400,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        },
        fullscreen: true,
        movable: false,
        resizable: false,
        kiosk: true,
        autoHideMenuBar: true,
        alwaysOnTop: true
    });

    ipcMain.on('button-click', (event, button) => {
        if(button == -1) {
            win.setBrowserView(null);
            currentView = new BrowserView(viewPrefs);
        } else if(button == -2) {
            currentView.webContents.goBack();
            updateBackButton(win);
        } else {
            updateBrowserView(win, button);
        }
    });
    ipcMain.on('webview-scrolled', (event) => {
        resetIdling(win);
    });
    ipcMain.on('browser-animation-ready', (event) => {
        win.setBrowserView(currentView);
    });

    win.loadFile('index.html');
    return win;
}

var idleId = 0;

const clearIdling = () => {
    clearTimeout(idleId);
};

const IdleMinutes = 3;
const ExtendedIdleMinutes = 6;

const resetIdling = (win) => {
    clearIdling();
    idleId = setTimeout(triggerIdling, 1000 * 60 * IdleMinutes, win);
}

// for when it detects media playing, use a longer delay.
const resetIdlingExtended = (win) => {
    clearIdling();
    idleId = setTimeout(triggerIdling, 1000 * 60 * ExtendedIdleMinutes, win);
}

const triggerIdling = (win) => {
    clearIdling();
    win.loadFile('index.html').then(() => {
        win.setBrowserView(null);
        currentView = new BrowserView(viewPrefs);
    });
}

var currentView = null;

const padding = 50, bottomPadding = 300;

const updateBrowserView = (win, button) => {
    const url = buttonUrls[button];
    currentView.webContents.setWindowOpenHandler(({url}) => {
        return { action: 'deny' };
    });
    currentView.webContents.on('did-navigate-in-page', (event) => {
        updateBackButton(win);
    });
    currentView.webContents.on('did-navigate', (event) => {
        updateBackButton(win);
    });
    currentView.webContents.on('media-started-playing', (event) => {
        resetIdlingExtended(win);
    });
    currentView.webContents.on('media-paused', (event) => {
        resetIdling(win);
    });
    currentView.setBounds({ x: padding, y: padding, width: win.getSize()[0] - 2*padding, height: win.getSize()[1] - bottomPadding });
    currentView.webContents.loadURL(url).then(() => {
        updateBackButton(win);
        resetIdling(win);
        win.webContents.send('finish-loading');
    });
}

const updateBackButton = (win) => {
    resetIdling(win);
    if(currentView.webContents.canGoBack()) {
        win.webContents.send('disable-back-button', false);
    } else
        win.webContents.send('disable-back-button', true);
}

app.whenReady().then(() => {
    currentView = new BrowserView(viewPrefs);
    const win = createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    });
});

app.on('window-all-closed', () => {
    if(process.platform !== 'darwin') app.quit();
});