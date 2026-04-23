let audio = document.getElementById("audio");
let btn = document.getElementById("playBtn");
let lastTime = 0;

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

let start = new Date(2024, 7, 19); // 19 أغسطس 2024

// حساب العداد بشكل دقيق
function updateCounter() {
    let now = new Date();
    let date = new Date(start);
    
    let years = 0, months = 0, days = 0;
    
    // التحقق من أن التاريخ الأولي ليس في المستقبل
    if (start > now) {
        document.getElementById("y").textContent = "0";
        document.getElementById("mo").textContent = "0";
        document.getElementById("d").textContent = "0";
        document.getElementById("h").textContent = "0";
        document.getElementById("m").textContent = "0";
        document.getElementById("s").textContent = "0";
        return;
    }
    
    // حساب السنوات الكاملة
    while (new Date(date.getFullYear() + 1, date.getMonth(), date.getDate()) <= now) {
        years++;
        date.setFullYear(date.getFullYear() + 1);
    }
    
    // حساب الأشهر الكاملة
    while (new Date(date.getFullYear(), date.getMonth() + 1, date.getDate()) <= now) {
        months++;
        date.setMonth(date.getMonth() + 1);
    }
    
    // حساب الأيام الكاملة
    while (new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1) <= now) {
        days++;
        date.setDate(date.getDate() + 1);
    }
    
    // حساب الباقي (ساعات ودقائق وثواني)
    let diff = now - date;
    let hours = Math.floor(diff / (1000 * 60 * 60));
    let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // التأكد من أن الأرقام ليست سالبة
    years = Math.max(0, years);
    months = Math.max(0, months);
    days = Math.max(0, days);
    hours = Math.max(0, hours);
    minutes = Math.max(0, minutes);
    seconds = Math.max(0, seconds);
    
    // تحديث العناصر
    document.getElementById("y").textContent = years;
    document.getElementById("mo").textContent = months;
    document.getElementById("d").textContent = days;
    document.getElementById("h").textContent = hours;
    document.getElementById("m").textContent = minutes;
    document.getElementById("s").textContent = seconds;
}

// تحديث العداد عند تحميل الصفحة وكل ثانية
updateCounter();
setInterval(updateCounter, 1000);

let cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    cards.forEach(c => {
        if(c.getBoundingClientRect().top < window.innerHeight - 50){
            c.classList.add("show");
        }
    });
});

for(let i=0; i<15; i++){
    let heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    document.getElementById("hearts").appendChild(heart);
}