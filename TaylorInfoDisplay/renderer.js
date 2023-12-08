function onButtonClick(number) {
    if(number == -1) {
        window.location.href = "./index.html";
        window.electronAPI.buttonClick(number);
    } else if(number >= 0) {
        window.location.href = "./browser.html";
        window.electronAPI.buttonClick(number);
    } else {
        window.electronAPI.buttonClick(number);
    }
}
window.electronAPI.handleDisableBackButton((event, disable) => {
    if(disable == true) {
        document.getElementById("url-back-button").classList.add("disabled");
    } else {
        document.getElementById("url-back-button").classList.remove("disabled");
    }
});
window.electronAPI.handleFinishLoading((event) => {
    document.getElementById("loading-box").classList.add("disabled");
});
document.getElementById("browser-box").addEventListener('animationend', (event) => {
    window.electronAPI.animationReady();
});