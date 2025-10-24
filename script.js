const levels = ["registers", "cache", "ram", "disk"];
const messages = [
  "✅ Found in Registers (super fast!)",
  "✅ Found in Cache (fast access)",
  "❌ Cache Miss → Found in RAM (moderate speed)",
  "❌ Cache + RAM Miss → Fetched from Disk (very slow)"
];

function resetLevels() {
  levels.forEach(lvl => {
    document.getElementById(lvl).classList.remove("active");
  });
}

function fetchData() {
  resetLevels();
  document.getElementById("log").innerText = "Fetching data...";

  // Randomly decide where the data will be found
  const foundAt = Math.floor(Math.random() * levels.length);

  let i = 0;
  const interval = setInterval(() => {
    if (i > 0) document.getElementById(levels[i - 1]).classList.remove("active");
    const current = document.getElementById(levels[i]);
    current.classList.add("active");

    if (i === foundAt) {
      clearInterval(interval);
      document.getElementById("log").innerText = messages[i];
    } else {
      i++;
    }
  }, 800);
}
