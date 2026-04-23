let msg = "حبيت أكتب لك رسالة خاصة هنا، عشان انتى اجمل حاجه فى حياتى ودايما بيتقال ان  كل واحد ليه طموحه وانتى حلمى وطموحى عايزك دايما جمبى عشان انا بحبك❤️.\nانتِ مش بس حبيبتي، انتِ صاحبتي وكُل حاجة حلوة في حياتي.";
let i = 0;

function type(){
    if(i < msg.length){
        let char = msg[i];
        if(char === '\n'){
            document.getElementById("text").innerHTML += '<br>';
        } else {
            document.getElementById("text").innerHTML += char;
        }
        i++;
        setTimeout(type, 35);
    } else {
        document.getElementById("nextBtn").style.display = "inline-block";
    }
}

let audio = document.getElementById("audio");
let btn = document.getElementById("playBtn");

// Update music time every 500ms
setInterval(() => {
    if(!audio.paused){
        localStorage.setItem('musicTime', audio.currentTime);
        localStorage.setItem('musicPaused', '0');
    }
}, 500);

window.addEventListener('beforeunload', () => {
    localStorage.setItem('musicTime', audio.currentTime);
    localStorage.setItem('musicPaused', audio.paused ? '1' : '0');
});

function initAudio(){
    let storedTime = parseFloat(localStorage.getItem('musicTime') || '0');
    let storedPaused = localStorage.getItem('musicPaused') === '1';

    if(!isNaN(storedTime) && storedTime > 0){
        audio.currentTime = storedTime;
    }

    if(!storedPaused){
        setTimeout(() => {
            audio.play().then(() => {
                btn.innerText = "⏸";
            }).catch(() => {
                document.body.addEventListener("click", () => {
                    audio.play();
                    btn.innerText = "⏸";
                }, { once: true });
            });
        }, 150);
    } else {
        btn.innerText = "▶";
    }
}

window.addEventListener('load', () => {
    setTimeout(initAudio, 200);
});

function toggleMusic(){
    if(audio.paused){
        audio.play();
        btn.innerText = "⏸";
    } else {
        audio.pause();
        btn.innerText = "▶";
    }
}

type();

function goHome(){
    localStorage.setItem('musicTime', audio.currentTime);
    localStorage.setItem('musicPaused', audio.paused ? '1' : '0');
    window.location.href = "home.html";
}

for(let i=0; i<15; i++){
    let heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    document.getElementById("hearts").appendChild(heart);
}