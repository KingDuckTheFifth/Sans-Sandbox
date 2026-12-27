const box = document.querySelector("#movingbox");
const pap = document.querySelector("#papyrus");
const bone = document.querySelector("#bone");
const spaghetti = document.querySelector("#spaghetti");
const blaster = document.querySelector("#blaster");
const laser = document.querySelector("#laser");
const music = new Audio("song.mp3");
const hp1 = document.getElementById("hp1");
const hp2 = document.getElementById("hp2");
music.loop = true;
music.volume = 0.5;
let musicStarted = false;
let x_movement = 0;
let y_movement = 0;
let papx_movement = 0;
let papy_movement = 0;
const friction = 0.9;
let sansHP = 1.0;
let papHP = 640.0;
let x = 100, y = 200;
let papx = 150, papy = 200;
let bonex = 0, boney = 0;
let spaghettix = 0, spaghettiy = 0;
let blasterx = 0, blastery = 0;
let love = false;
let boneangle = 0;
let boneActive = false;
let boneActiveAttack = false;
let spaghettiActive = false;
let papspeed = 1
let fall = false;
let cool = 0;
let bones = 3;
let frozen = 0;
let blasterActive = false;
let blasterdistancex = papx - blasterx;
let blasterdistancey = papy - blastery;
let blasterangle = Math.atan2(blasterdistancey, blasterdistancex) * (180 / Math.PI);
let num = 0;
let laserTimer = 0;
let laserWidth = 0;
let laserStart = 0;
let dashCool = 0;
let boneSize = 1.0;
let boneAttackCooldown = 1000;
laser.style.display = "none";
bone.style.display = "none";
spaghetti.style.display = "none";
blaster.style.display = "none";

const keys = {};
window.addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;
  if (!musicStarted) {
    music.play();
    musicStarted = true;
  }
});
window.addEventListener("keyup", (e) => keys[e.key.toLowerCase()] = false);

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}



const loop = setInterval(_ => {
  if (keys["arrowright"]) papx_movement+= papspeed;
  if (keys["arrowleft"]) papx_movement-= papspeed;
  if (keys["arrowdown"]) papy_movement+= papspeed;
  if (keys["arrowup"]) papy_movement-= papspeed;

  if (frozen <= 0 && !blasterActive) {
    box.style.filter = "none";
    if (keys["d"]) x_movement+= 2;
    if (keys["a"]) x_movement-= 2;
    if (keys["s"]) y_movement+= 2;
    if (keys["w"]) y_movement-= 2;
    if (keys["q"] && !boneActive && bones >= 1 && !boneActiveAttack) {
      boneActive = true;
      bones -= 1
      boney = y;
      bonex = x;
      bone.style.display = "block";
    };
    if (keys["e"]) if (!love) x = getRandomInt(0, window.innerWidth - 50), y = getRandomInt(0, window.innerHeight - 70);
    if (keys["r"] && !love && bones >= 2) {
      blasterx = x;
      blastery = y;
      blasterdistancex = papx - blasterx
      blasterdistancey = papy - blastery
      blasterangle = Math.atan2(blasterdistancey, blasterdistancex) * (180 / Math.PI);
      bones -= 2;
      laserWidth = 0;
      blasterActive = true;
      blaster.style.display = "block";
      num = 0;

    }
  } else {
    if (frozen > 0) {
      box.style.filter = "sepia(100%) hue-rotate(170deg) saturate(400%) brightness(1.3)";
    }
    x_movement = 0;
    y_movement = 0;
  }

  if (blasterActive) {
    if (laserTimer === 0) {
      num += (blasterangle - num) * 0.1;
      blaster.style.transform = `rotate(${num - 90}deg)`;

      if (Math.abs(blasterangle - num) < 3) {
        laserTimer = 50
        laserStart = 15;
        if (laserStart < 0) {
          laser.style.display = "block";
          laser.style.top = (blastery + 10) + "px";
          laser.style.left = (blasterx + 25) + "px";
          laser.style.transform = `rotate(${num}deg)`;
        }
      }
    } else {
      if (laserStart < 0) {
        laser.style.top = (blastery + 10) + "px";
        laser.style.left = (blasterx + 25) + "px";
        laser.style.transform = `rotate(${num}deg)`;
        laser.style.display = "block"
        laserWidth += 80;
        laser.style.width = laserWidth + "px";
        let currentAngle = Math.atan2(papy - blastery, papx - blasterx) * (180 / Math.PI);
        if (Math.abs(currentAngle - num) < 8) {
          cool = 100;
          papx_movement = getRandomInt(-50, 50);
          papy_movement = getRandomInt(-50, 50);
          papHP -= 50;
        }
      }
      laserTimer--
      if (laserTimer <= 0) {
        blasterActive = false;
        blaster.style.display = "none";
        laser.style.display = "none";
        num = 0;
      }
    }
  }

  if (boneActive) {
    boneSize = 1;
    bonex += (papx - bonex) * 0.08;
    boney += (papy - boney) * 0.08;
    if (Math.abs(papx - bonex) < 15 && Math.abs(papy - boney) < 15) {
      boneActive = false;
      bone.style.display = "none";
      cool = 100;
      spaghettiActive = false;
      spaghetti.style.display = "none";
      papHP -= 20;
    }
  }
  if (keys["shift"] && cool < 0 && Math.abs(y - papy) < window.innerWidth*0.35 && Math.abs(x - papx) < window.innerWidth*0.35) {
    papspeed = 0.5;
    love = true;
    x += (papx - x) * 0.05;
    y += (papy - y) * 0.05;
  } else {
    love = false;
    papspeed = 1;
  };
  if (keys["."] && dashCool < 0) {
    dashCool = 50;
    papx_movement *= 4;
    papy_movement *= 4;
  }
  if (keys["enter"] && cool < 0 && !boneActive && !boneActiveAttack && boneAttackCooldown < 0) {
    boneSize = 15;
    boneActiveAttack = true;
    bone.style.display = "block";
  }
  if (boneActiveAttack) {
    boneAttackCooldown = 1000;
    let hitRadius = 15 * boneSize;
    if (Math.abs(x - bonex) < hitRadius && Math.abs(y - boney) < hitRadius) {
      x_movement = getRandomInt(-60, 60);
      y_movement = getRandomInt(-60, 60);
      sansHP -= 0.01
    }
    boneangle += 15;;
    bonex = papx + 15;
    boney = papy + 25;
    if (boneSize > 1) {
      boneSize -= 0.2;
    }
    if (boneSize <= 1) {
      boneSize = 1;
      bone.style.display = "none";
      boneActiveAttack = false;
    }
  }
  if (keys["/"] && cool < 0 && !spaghettiActive) {
    y_movement += 5, fall = true;
  } else {
    fall = false;
  }
  if (keys["'"] && !spaghettiActive && frozen <= 0) {
    spaghettiActive = true;
    spaghettiy = papy;
    spaghettix = papx;
    spaghetti.style.display = "block";
  };
  if (spaghettiActive) {
    spaghettix += (x - spaghettix) * 0.10;
    spaghettiy += (y - spaghettiy) * 0.10;
    if (Math.abs(x - spaghettix) < 15 && Math.abs(y - spaghettiy) < 15) {
      spaghettiActive = false;
      spaghetti.style.display = "none";
      frozen = 100;
      sansHP -= 0.01
    }
  };
  if (sansHP <= 0) {
    alert("Papyrus wins!");
    location.reload();
  } if (papHP <= 0) {
    alert("Sans wins!");
    location.reload();
  }
  boneangle += 15;
  bone.style.transform = `scale(${boneSize}) rotate(${boneangle}deg)`
  box.style.top = y + "px";
  box.style.left = x + "px";
  pap.style.top = papy + "px";
  pap.style.left = papx + "px";
  bone.style.top = boney + "px";
  bone.style.left = bonex + "px";
  spaghetti.style.top = spaghettiy + "px";
  spaghetti.style.left = spaghettix + "px";
  blaster.style.top = blastery + "px";
  blaster.style.left = blasterx + "px";
  hp1.textContent = Math.round(sansHP * 100) / 100;
  hp2.textContent = Math.round(papHP * 100) / 100;
  hp1.style.top = (y - 40) + "px";
  hp1.style.left = (x + 25) + "px";
  hp2.style.top = (papy - 40) + "px";
  hp2.style.left = (papx + 30) + "px";
  x_movement *= friction;
  y_movement *= friction;
  papx_movement *= friction;
  papy_movement *= friction;
  x += x_movement;
  y += y_movement;
  papx += papx_movement;
  papy += papy_movement;
  if (x < -50) x = window.innerWidth;
  if (x > window.innerWidth) x = -50;
  if (y < -70) y = window.innerHeight;  
  if (fall && y >= window.innerHeight - 70) {
    y = window.innerHeight - 70;
    y_movement = 0;
  } else if (y > window.innerHeight) {
    y = -70;
  }
  if (papx <= 0) papx = 0;
  if (papx >= window.innerWidth - 60) papx = window.innerWidth - 60;
  if (papy <= 0) papy = 0;
  if (papy >= window.innerHeight - 100) papy = window.innerHeight - 100;
  cool--
  frozen--
  dashCool--
  laserStart--
  boneAttackCooldown--
  if (bones < 3) {
    bones+= 0.002
  }
}, 16);