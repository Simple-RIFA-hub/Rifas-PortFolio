const OpenBtn = document.getElementById('open');
const CloseBtn = document.getElementById('close');
const MobileMenu = document.getElementById('mobile-menu');
const Blur = document.getElementById('blur-overlay');
const MobileLinks=document.querySelectorAll('.mobile-link');

OpenBtn.addEventListener('click', () => {
    MobileMenu.classList.remove('hidden');
    Blur.classList.remove('hidden');
});

CloseBtn.addEventListener('click', () => {
    MobileMenu.classList.add('hidden');
    Blur.classList.add('hidden');
});
Blur.addEventListener('click', () => {
    MobileMenu.classList.add('hidden');
    Blur.classList.add('hidden');
});

MobileLinks.forEach(links=>{
    links.addEventListener('click',()=>{
        MobileMenu.classList.add('hidden');
        Blur.classList.add('hidden');
    })
})


// circle Animation******
document.querySelectorAll(".radial.bar").forEach(radial => {
  const percentText = radial.querySelector(".percentage");
  const targetPercent = parseInt(radial.dataset.percent); // use data-percent
  const circle = radial.querySelector(".path");

  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  let current = 0;

  const animate = setInterval(() => {
    if (current >= targetPercent) {
      clearInterval(animate);
    } else {
      current++;
      percentText.textContent = current + "%";
      circle.style.strokeDashoffset = circumference - (circumference * current) / 100;
    }
  }, 20);
});




