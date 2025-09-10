// Generate balloons in random colors
const colors = ["#ff6b6b", "#feca57", "#48dbfb", "#1dd1a1", "#f368e0"];

for (let i = 0; i < 20; i++) {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
  balloon.style.animationDuration = (5 + Math.random() * 5) + "s";
  document.body.appendChild(balloon);
}

// Surprise message after 2 seconds
setTimeout(() => {
  const surprise = document.getElementById("surprise");
  surprise.textContent = "🎊Wishing you the best in everything, thank you for being my best friend, my supporter, my ride or die...I know you have so many close friends, but i better be your fav one.  I miss you so much so come back asap. ILOVEYOU! 💖";
  surprise.style.opacity = 1;
}, 3000);

