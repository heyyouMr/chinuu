const $ = (i) => document.getElementById(i),
  c = $("c"),
  x = c.getContext("2d"),
  calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
let P = [],
  on = false;
function burst(px, py, heart) {
  if (calm) return;
  const col = ["#ff6f91", "#ffd27d", "#ff9ec4", "#c9a0ff"][
    (Math.random() * 4) | 0
  ];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * 6.283,
      v = 2 + Math.random() * 3;
    P.push({
      x: px,
      y: py,
      dx: Math.cos(a) * v,
      dy: Math.sin(a) * v,
      l: 80,
      col,
      heart: heart && i % 3 == 0,
    });
  }
  if (!on) {
    on = true;
    draw();
  }
}
function draw() {
  x.clearRect(0, 0, c.width, c.height);
  P = P.filter((p) => p.l-- > 0);
  for (const p of P) {
    p.x += p.dx;
    p.y += p.dy;
    p.dx *= 0.97;
    p.dy = p.dy * 0.97 + 0.05;
    x.globalAlpha = p.l / 80;
    x.fillStyle = p.col;
    if (p.heart) {
      x.font = "18px serif";
      x.fillText("♥", p.x, p.y);
    } else {
      x.beginPath();
      x.arc(p.x, p.y, 3, 0, 7);
      x.fill();
    }
  }
  if (P.length) requestAnimationFrame(draw);
  else on = false;
}
function show(n, heart) {
  c.width = innerWidth;
  c.height = innerHeight;
  for (let i = 0; i < n; i++)
    setTimeout(
      () =>
        burst(
          innerWidth * (0.15 + Math.random() * 0.7),
          innerHeight * (0.1 + Math.random() * 0.4),
          heart,
        ),
      i * 350,
    );
}
const no = [
  "Hmm, you’re not my Chinu 😤 Try again.",
  "Nice try. This letter is taken 💅",
  "Still not Chinu. I’m suspicious 🤨",
];
let t = 0;
$("f").onsubmit = (e) => {
  e.preventDefault();
  if ($("nm").value.toLowerCase().includes("chinu")) {
    $("gate").hidden = true;
    $("cover").hidden = false;
    show(4, true);
  } else {
    $("msg").textContent = no[t++ % 3];
    const g = $("f");
    g.classList.remove("shake");
    void g.offsetWidth;
    g.classList.add("shake");
  }
};
let dodge = 0,
  got = 0;
function run() {
  if (dodge > 5) return;
  dodge++;
  $("nob").style.transform =
    `translate(${(Math.random() - 0.5) * 160}px,${(Math.random() - 0.5) * 90}px)`;
  $("yes").style.transform = `scale(${1 + dodge * 0.08})`;
}
$("nob").onpointerenter = run;
$("nob").onclick = () => {
  run();
  $("nob").textContent = [
    "Sure? 🥺",
    "Think again 😤",
    "Wrong button 💅",
    "Okay, maybe? 👉👈",
  ][dodge % 4];
  if (dodge > 5)
    (($("nob").textContent = "Fine, yes 🙈"), ($("nob").onclick = yes));
};
function yes() {
  $("g1").innerHTML = "<p><b>Knew it 😌💖</b></p>";
  $("hug").hidden = false;
  show(3, true);
}
$("yes").onclick = yes;
$("env").onclick = () => {
  $("env").classList.add("go");
  setTimeout(() => {
    $("cover").hidden = true;
    $("main").hidden = false;
    scrollTo(0, 0);
    show(5);
  }, 500);
};
$("hug").onclick = () => {
  $("note").hidden = false;
  $("hug").hidden = true;
  show(7, true);
  $("note").scrollIntoView({
    behavior: calm ? "auto" : "smooth",
    block: "center",
  });
};
