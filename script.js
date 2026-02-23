// PARALLAX
window.addEventListener("scroll", function () {
    const scrollY = window.pageYOffset;
    const layers = document.querySelectorAll(".layer");
  
    layers.forEach(layer => {
      const speed = layer.dataset.speed;
      layer.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });
  
  // BUBBLES GENERATOR
  const bubbleContainer = document.querySelector(".bubbles");
  
  for(let i=0;i<40;i++){
    const bubble = document.createElement("span");
    const size = Math.random()*15+5;
    bubble.style.width=size+"px";
    bubble.style.height=size+"px";
    bubble.style.left=Math.random()*100+"vw";
    bubble.style.animationDuration=(Math.random()*10+5)+"s";
    bubble.style.animationDelay=Math.random()*5+"s";
    bubbleContainer.appendChild(bubble);
  }
  
  // GLOWING CREATURES GENERATOR
  const glowContainer = document.querySelector(".glow-creatures");
  
  for(let i=0;i<60;i++){
    const dot = document.createElement("span");
    dot.style.left = Math.random()*100+"vw";
    dot.style.top = Math.random()*100+"vh";
    dot.style.animationDuration = (Math.random()*15+10)+"s";
    dot.style.animationDelay = Math.random()*5+"s";
    glowContainer.appendChild(dot);
  }