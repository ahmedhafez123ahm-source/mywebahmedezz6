// ✨ كتابة الرسالة
let msg="أنا مش بعرف أقول كل اللي جوايا... بس إنتي أجمل حاجة حصلتلي ❤️";
let i=0;

function type(){
    if(i<msg.length){
        document.getElementById("text").innerHTML+=msg[i];
        i++;
        setTimeout(type,35);
    } else {
        document.getElementById("nextBtn").style.display="inline-block";
    }
}
type();

function showHome(){
    document.getElementById("introScreen").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");
    document.getElementById("musicBar").classList.remove("hidden");
    document.getElementById("nextBtn").style.display="none";
    document.getElementById("audio").play().catch(()=>{});
}

// ⏳ العداد
let start=new Date("2024-01-01");

setInterval(()=>{
let now=new Date();
let diff=now-start;

document.getElementById("d").innerText=Math.floor(diff/86400000);
document.getElementById("h").innerText=Math.floor(diff/3600000)%24;
document.getElementById("m").innerText=Math.floor(diff/60000)%60;
document.getElementById("s").innerText=Math.floor(diff/1000)%60;

},1000);


// 🎵 الموسيقى
let audio=document.getElementById("audio");
let btn=document.getElementById("playBtn");

// محاولة تشغيل الموسيقى تلقائياً عند تحميل الصفحة
window.addEventListener("load",()=>{
    audio.play().then(()=>{
        btn.innerText="⏸";
    }).catch(()=>{
        // إذا منع المتصفح التشغيل التلقائي، ننتظر أول تفاعل
        document.body.addEventListener("click",()=>{
            audio.play();
            btn.innerText="⏸";
        },{once:true});
    });
});

// زرار تشغيل/إيقاف
function toggleMusic(){
    if(audio.paused){
        audio.play();
        btn.innerText="⏸";
    }else{
        audio.pause();
        btn.innerText="▶";
    }
}


// ✨ ظهور الصور
let cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{
    cards.forEach(c=>{
        if(c.getBoundingClientRect().top < window.innerHeight - 50){
            c.classList.add("show");
        }
    });
});


// ❤️ قلوب
for(let i=0;i<15;i++){
    let heart=document.createElement("span");
    heart.innerHTML="❤️";
    heart.style.left=Math.random()*100+"%";
    heart.style.animationDuration=(5+Math.random()*5)+"s";
    document.getElementById("hearts").appendChild(heart);
}