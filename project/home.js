let msg = "مش بعرف اعبر عن الى جوايا بالكلام فقررت اعمل الحاجه الى بعرف اعملها واهاديها ليكى❤️";
let i = 0;

function type(){
    if(i < msg.length){
        document.getElementById("text").innerHTML += msg[i];
        i++;
        setTimeout(type, 35);
    } else {
        document.getElementById("nextBtn").style.display = "inline-block";
    }
}

type();

let audio = document.getElementById("audio");
let btn = document.getElementById("playBtn");

function initAudio(){
    let storedTime = parseFloat(localStorage.getItem('musicTime') || '0');
    let storedPaused = localStorage.getItem('musicPaused') === '1';

    if(!isNaN(storedTime) && storedTime > 0){
        audio.currentTime = storedTime;
    }

    if(!storedPaused){
        audio.play().then(() => {
            btn.innerText = "⏸";
        }).catch(() => {
            document.body.addEventListener("click", () => {
                audio.play();
                btn.innerText = "⏸";
            }, { once: true });
        });
    } else {
        btn.innerText = "▶";
    }
}

window.addEventListener("load", initAudio);

function toggleMusic(){
    if(audio.paused){
        audio.play();
        btn.innerText = "⏸";
    } else {
        audio.pause();
        btn.innerText = "▶";
    }
}

function goNext(){
    localStorage.setItem('musicTime', audio.currentTime);
    localStorage.setItem('musicPaused', audio.paused ? '1' : '0');
    window.location.href = "page2.html";
}

for(let i=0; i<15; i++){
    let heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    document.getElementById("hearts").appendChild(heart);
}