function onButtonClick(number) {
    if(number == -1)
        window.location.href = "./index.html";
    else
        window.location.href = "./browser.html";
    window.electronAPI.buttonClick(number);
}