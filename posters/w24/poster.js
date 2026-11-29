const canvas =
  document.getElementById("particleCanvas");

const ctx =
  canvas.getContext("2d");



/* ==============================
   기본 설정
============================== */

const CONFIG = {

  dotColor: "#111111",

  // 원 크기
  dotRadius: 1.45,


  // 원 사이 간격
  // 작게 할수록 원이 많아짐
  sampleGap: 5,


  // 처음 원이 흩어져 있는 시간
  holdTime: 3500,


  // 원이 글자로 이동하는 시간
  moveDuration: 5200,


  // 완성된 글자가 유지되는 시간
  titleHoldTime: 5000,


  // 다시 흩어지는 시간
  scatterDuration: 3200,


  // 반복되기 전 쉬는 시간
  loopPause: 1000

};



let particles = [];

let phaseStart =
  performance.now();

let phase =
  "scatterHold";

let cssWidth = 0;

let cssHeight = 0;



/* ==============================
   PARTICLE
============================== */

class Particle {

  constructor(targetX, targetY) {

    /* 글자가 되었을 때 위치 */

    this.targetX = targetX;

    this.targetY = targetY;



    /* 처음 랜덤 위치 */

    this.x =
      Math.random() * cssWidth;

    this.y =
      Math.random() * cssHeight;



    this.startX =
      this.x;

    this.startY =
      this.y;



    /* 다시 흩어질 위치 */

    this.scatterX =
      Math.random() * cssWidth;

    this.scatterY =
      Math.random() * cssHeight;



    /* 미세 움직임 */

    this.phaseOffset =
      Math.random() *
      Math.PI *
      2;



    /* 원 크기를 조금씩 다르게 */

    this.size =
      CONFIG.dotRadius *
      (
        0.75 +
        Math.random() * 0.55
      );

  }



  setStart() {

    this.startX =
      this.x;

    this.startY =
      this.y;

  }



  setNewScatterTarget() {

    this.scatterX =
      Math.random() *
      cssWidth;

    this.scatterY =
      Math.random() *
      cssHeight;

  }



  draw() {

    ctx.beginPath();

    ctx.arc(

      this.x,
      this.y,
      this.size,

      0,

      Math.PI * 2

    );


    ctx.fillStyle =
      CONFIG.dotColor;


    ctx.fill();

  }

}



/* ==============================
   움직임을 부드럽게
============================== */

function easeInOutCubic(t) {

  return t < 0.5

    ? 4 * t * t * t

    : 1 -
      Math.pow(
        -2 * t + 2,
        3
      ) / 2;

}



/* ==============================
   글자의 픽셀 좌표 가져오기
============================== */

function getTextTargets() {


  const off =
    document.createElement(
      "canvas"
    );


  off.width =
    Math.max(
      1,
      Math.floor(cssWidth)
    );


  off.height =
    Math.max(
      1,
      Math.floor(cssHeight)
    );


  const octx =
    off.getContext("2d");



  octx.clearRect(

    0,
    0,

    off.width,
    off.height

  );



  octx.fillStyle =
    "#000";


  octx.textAlign =
    "center";


  octx.textBaseline =
    "middle";



  /* =========================
     MAIN TITLE
  ========================= */


  const line1 =
    "SMALL YET";


  const line2 =
    "IMMENSE";



  let fontSize =
    Math.floor(
      cssWidth * 0.16
    );


  const maxWidth =
    cssWidth * 0.92;



  /* 화면 크기에 맞게
     글씨 크기 자동 조절 */

  do {


    octx.font =

      `900 ${fontSize}px
      Arial,
      Helvetica,
      sans-serif`;



    if (

      octx
        .measureText(line1)
        .width <= maxWidth

      &&

      octx
        .measureText(line2)
        .width <= maxWidth

    ) {

      break;

    }


    fontSize -= 2;


  } while (
    fontSize > 30
  );



  const centerX =
    cssWidth / 2;


  const centerY =
    cssHeight / 2;



  const lineGap =
    fontSize * 0.94;



  octx.font =

    `900 ${fontSize}px
    Arial,
    Helvetica,
    sans-serif`;



  /* 첫 번째 줄 */

  octx.fillText(

    line1,

    centerX,

    centerY -
    lineGap / 2

  );



  /* 두 번째 줄 */

  octx.fillText(

    line2,

    centerX,

    centerY +
    lineGap / 2

  );



  /* =========================
     글자의 픽셀 읽기
  ========================= */


  const image =

    octx.getImageData(

      0,
      0,

      off.width,
      off.height

    ).data;



  const points = [];



  for (

    let y = 0;

    y < off.height;

    y += CONFIG.sampleGap

  ) {


    for (

      let x = 0;

      x < off.width;

      x += CONFIG.sampleGap

    ) {


      const alpha =

        image[
          (
            y *
            off.width +
            x
          ) *
          4 +
          3
        ];



      if (
        alpha > 120
      ) {


        points.push({

          x:
            x +
            (
              Math.random() -
              0.5
            ) *
            1.6,


          y:
            y +
            (
              Math.random() -
              0.5
            ) *
            1.6

        });


      }

    }

  }



  return points;

}



/* ==============================
   원 생성
============================== */

function buildParticles() {


  particles =

    getTextTargets()

      .map(

        p =>
          new Particle(
            p.x,
            p.y
          )

      );



  phase =
    "scatterHold";


  phaseStart =
    performance.now();

}



/* ==============================
   Canvas 크기 맞추기
============================== */

function resizeCanvas() {


  const rect =
    canvas
      .getBoundingClientRect();



  cssWidth =
    rect.width;


  cssHeight =
    rect.height;



  const dpr =

    Math.min(

      window.devicePixelRatio || 1,

      2

    );



  canvas.width =

    Math.floor(
      cssWidth * dpr
    );


  canvas.height =

    Math.floor(
      cssHeight * dpr
    );



  ctx.setTransform(

    dpr,
    0,
    0,
    dpr,
    0,
    0

  );



  buildParticles();

}



/* ==============================
   단계 변경
============================== */

function startPhase(
  nextPhase,
  now
) {


  phase =
    nextPhase;


  phaseStart =
    now;



  particles.forEach(

    p => {


      p.setStart();



      if (
        nextPhase ===
        "scatter"
      ) {


        p.setNewScatterTarget();

      }


    }

  );

}



/* ==============================
   Animation
============================== */

function update(now) {


  const elapsed =

    now -
    phaseStart;



  /* 처음 흩어져 있음 */

  if (
    phase ===
    "scatterHold"
  ) {


    particles.forEach(

      p => {


        p.x +=

          Math.cos(

            now *
            0.0008 +

            p.phaseOffset

          ) *
          0.035;



        p.y +=

          Math.sin(

            now *
            0.001 +

            p.phaseOffset

          ) *
          0.035;


      }

    );



    if (

      elapsed >=
      CONFIG.holdTime

    ) {


      startPhase(
        "forming",
        now
      );

    }

  }



  /* =========================
     원 → 글자
  ========================= */

  else if (
    phase ===
    "forming"
  ) {


    const t =

      Math.min(

        elapsed /
        CONFIG.moveDuration,

        1

      );



    const e =
      easeInOutCubic(t);



    particles.forEach(

      p => {


        p.x =

          p.startX +

          (
            p.targetX -
            p.startX
          ) *
          e;



        p.y =

          p.startY +

          (
            p.targetY -
            p.startY
          ) *
          e;


      }

    );



    if (
      t >= 1
    ) {


      startPhase(
        "titleHold",
        now
      );

    }

  }



  /* =========================
     완성된 글자
  ========================= */

  else if (
    phase ===
    "titleHold"
  ) {


    particles.forEach(

      p => {


        p.x =

          p.targetX +

          Math.cos(

            now *
            0.0013 +

            p.phaseOffset

          ) *
          0.35;



        p.y =

          p.targetY +

          Math.sin(

            now *
            0.0011 +

            p.phaseOffset

          ) *
          0.35;


      }

    );



    if (

      elapsed >=
      CONFIG.titleHoldTime

    ) {


      startPhase(
        "scatter",
        now
      );

    }

  }



  /* =========================
     글자 → 흩어지기
  ========================= */

  else if (
    phase ===
    "scatter"
  ) {


    const t =

      Math.min(

        elapsed /
        CONFIG.scatterDuration,

        1

      );



    const e =
      easeInOutCubic(t);



    particles.forEach(

      p => {


        p.x =

          p.startX +

          (
            p.scatterX -
            p.startX
          ) *
          e;



        p.y =

          p.startY +

          (
            p.scatterY -
            p.startY
          ) *
          e;


      }

    );



    if (
      t >= 1
    ) {


      startPhase(
        "pause",
        now
      );

    }

  }



  /* 다시 시작 */

  else if (
    phase ===
    "pause"
  ) {


    if (

      elapsed >=
      CONFIG.loopPause

    ) {


      startPhase(
        "forming",
        now
      );

    }

  }

}



/* ==============================
   DRAW
============================== */

function render(now) {


  ctx.clearRect(

    0,
    0,

    cssWidth,
    cssHeight

  );



  update(now);



  particles.forEach(

    p =>
      p.draw()

  );



  requestAnimationFrame(
    render
  );

}



window.addEventListener(

  "resize",

  resizeCanvas

);



resizeCanvas();


requestAnimationFrame(
  render
);