// Title letters
const titleText = "For My Only Love ❤️";
const title = document.getElementById("title");
titleText.split("").forEach(char => {
    const span = document.createElement("span");
    span.className = "letter";
    span.textContent = char;
    title.appendChild(span);
});

// Envelope open
function openLetter() {
    document.getElementById("letter").style.display = "block";
    document.getElementById("music").play().catch(()=>{});
}

// Floating hearts
function createFloatingHearts() {
    const symbols = ["❤️","💖","💕","💘"];
    const count = window.innerWidth < 500 ? 10 : 20; // fewer on mobile
    for(let i=0;i<count;i++){
        const h = document.createElement("div");
        h.className = "heart-float";
        h.innerHTML = symbols[Math.floor(Math.random()*symbols.length)];
        h.style.left = Math.random()*100 + "vw";
        h.style.top = Math.random()*100 + "vh";
        h.style.fontSize = (0.8 + Math.random()*1.2) + "rem";
        h.style.animationDuration = (5 + Math.random()*5) + "s";
        document.body.appendChild(h);
    }
}
createFloatingHearts();

// No button dodge
const noBtn = document.getElementById("no");
let noCounter = 0;

function moveNoButton(){
    if(document.getElementById("yesBtn").style.display !== "none"){
        noCounter++;
        if(noCounter < 4){
            const x = Math.random()*40 - 20;
            const y = Math.random()*20 - 10;
            noBtn.style.transform = `translate(${x}px, ${y}px)`;
        } else {
            noBtn.style.left = "150%";
            noBtn.style.top = "50%";
            noBtn.style.transform = "translateY(-50%)";
            noBtn.style.cursor = "default";
        }
    }
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

// Yes button
const yesBtn = document.getElementById("yesBtn");
yesBtn.addEventListener("click", ()=>{
    yesBtn.style.display = "none";
    const yay = document.getElementById("yayMessage");
    yay.style.display = "block";

    // Letters animation
    const letters = document.querySelectorAll('.letter');
    letters.forEach(l => l.classList.add('pulse'));
    setTimeout(()=>letters.forEach(l => l.classList.remove('pulse')), 3000);

    noBtn.style.left = "150%";
    noBtn.style.top = "50%";
    noBtn.style.transform = "translateY(-50%)";
    noBtn.style.cursor = "default";

    // Hearts on click
    for(let i=0;i<20;i++){
        const heart = document.createElement("div");
        const symbols = ["❤️","💖","💘","💕","🌸","🥰","😍"];
        heart.innerHTML = symbols[Math.floor(Math.random()*symbols.length)];
        heart.style.position="absolute";
        heart.style.left = Math.random()*100 + "vw";
        heart.style.top = "90vh";
        heart.style.fontSize = (0.8+Math.random()*1.5) + "rem";
        heart.style.animation = `floatUp ${3+Math.random()*3}s ease forwards`;
        document.body.appendChild(heart);
        setTimeout(()=>heart.remove(),5000);
    }

    // Confetti
    for(let i=0;i<50;i++){
        const conf = document.createElement("div");
        conf.className = "confetti";
        conf.style.left = Math.random()*100 + "vw";
        conf.style.setProperty('--color',['#ff4d6d','#ffccd5','#ff758f','#ffe0e5'][Math.floor(Math.random()*4)]);
        conf.style.animation = `floatUp ${3+Math.random()*2}s ease forwards`;
        document.body.appendChild(conf);
        setTimeout(()=>conf.remove(),5000);
    }
});
