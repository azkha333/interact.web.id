`
const enterBtn = document.getElementById('enterBtn');
const start = document.getElementById('start');
const screen = document.getElementById('screen');
const forYouText = document.getElementById('forYouText');

enterBtn.onclick = () => {
  start.style.display = 'none';
  screen.classList.add('show');
  typeWriter(forYouText);
  spawnEmoji();
  trackMouseTouch();
};

// Typewriter effect
function typeWriter(element) {
  const text = element.innerText;
  element.innerText = '';
  let i=0;
  const speed=100;
  const timer = setInterval(()=>{
    if(i<text.length){ element.innerText += text.charAt(i); i++; }
    else clearInterval(timer);
  }, speed);
}

// Spawn floating emoji
function spawnEmoji(){
  const icons = ['🌸','✨','🌙','💫','🕊️'];
  setInterval(()=>{
    const e = document.createElement('div');
    e.className='emoji';
    e.innerText = icons[Math.floor(Math.random()*icons.length)];
    e.style.left=Math.random()*100+'vw';
    e.style.animationDuration=(5+Math.random()*5)+'s';
    document.body.appendChild(e);
    setTimeout(()=>e.remove(),11000);
  },400);
}

// Track mouse (PC) or touch (mobile) for emoji spawn
function trackMouseTouch(){
  document.addEventListener('mousemove', e => {
    // optional: could make emoji spawn near cursor
  });
  document.addEventListener('touchmove', e=>{
    // optional: could make emoji spawn near touch
  });
}