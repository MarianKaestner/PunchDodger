const glove1 = document.getElementById("glove1");
const glove2 = document.getElementById("glove2");

const easyButton = document.getElementById("easy");
const mediumButton = document.getElementById("medium");
const hardButton = document.getElementById("hard");
let current_mode;

const start_button = document.getElementById("start");
let interval;

function setCurrentMode(mode) {
    if(current_mode == mode || Boolean(interval)){
        return;
    }
    if(!Boolean(current_mode)) {
        current_mode = mode
    }
    current_mode.style.borderWidth = "2px";
    mode.style.borderWidth = "4px";
    current_mode = mode;
}

easyButton.onclick = function() {
    setCurrentMode(easyButton)
}

mediumButton.onclick = function() {
    setCurrentMode(mediumButton)
}

hardButton.onclick = function() {
    setCurrentMode(hardButton)
}

function punch(){
    let randomDelay;
    let punchDuration;
    switch(current_mode){
        case easyButton:
            randomDelay = Math.random()
            punchDuration = 1
            break;
        case mediumButton:
            randomDelay = Math.random()
            punchDuration = 0.5
            break;
        case hardButton:
            randomDelay = Math.random() * 0.5;
            punchDuration = 0.25
            break;
    }
    let glove_number = Math.floor(Math.random() * 2) + 1
    setTimeout(function(){
        if(glove_number == 1){
            glove1.style.animationDuration = `${punchDuration}s`;
            glove1.style.animationName = "punch1";
        }
        else{
            glove2.style.animationDuration = `${punchDuration}s`;
            glove2.style.animationName = "punch2";
        }
        setTimeout(function(){
        glove1.style.animationName = "";
        glove2.style.animationName = "";
        }, punchDuration * 1000);
    }, randomDelay * 1000)
}

start_button.onclick = function(){
    if(!Boolean(current_mode)){
        return
    }
    if(start_button.textContent == "Start"){
        switch(current_mode){
            case easyButton:
                interval = setInterval(punch, 2000);
                break;
            case mediumButton:
                interval = setInterval(punch, 1500);
                break;
            case hardButton:
                interval = setInterval(punch, 1000);
                break;
        }
        start_button.textContent = "Stopp";
    }
    else if(start_button.textContent == "Stopp"){
        clearInterval(interval);
        interval = undefined;
        start_button.textContent = "Start";
    }
    
}

