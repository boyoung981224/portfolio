/* =========================================================
   PUZZLE WORLD — NO.27
   STABLE VERSION
========================================================= */


/* =========================================================
   ELEMENTS
========================================================= */

const scenes =
    document.querySelectorAll(".scene");

const startButton =
    document.querySelector("#startButton");

const startScreen =
    document.querySelector("#startScreen");

const progressBar =
    document.querySelector("#progressBar");

const currentNumber =
    document.querySelector("#currentNumber");

const music =
    document.querySelector("#bgMusic");

const scene7 =
    document.querySelector("#scene7");

const playerWorld =
    document.querySelector(".player-world");

const cursorIcon =
    document.querySelector("#cursorIcon");


/* =========================================================
   SETTINGS
========================================================= */

/*
   음악 시작 위치
   KICK BACK의 34초 지점
*/

const MUSIC_START = 34;


/*
   장면 전환 시간

   숫자는 "포스터 시작 후 몇 초"인지 의미
*/

const timeline = [

    { scene: 1, time: 0 },

    { scene: 2, time: 5 },

    { scene: 3, time: 10 },

    { scene: 4, time: 15 },

    { scene: 5, time: 20 },

    { scene: 6, time: 25 },

    { scene: 7, time: 30 },

    { scene: 8, time: 38 },

    { scene: 9, time: 44 },

    { scene: 10, time: 50 }

];


/* =========================================================
   VARIABLES
========================================================= */

let currentScene = 1;

let started = false;

let startTime = 0;

let animationID = null;


/* =========================================================
   SHOW SCENE
========================================================= */

function showScene(number) {

    if(currentScene === number) {

        return;

    }


    currentScene = number;


    /* 모든 장면 제거 */

    scenes.forEach(scene => {

        scene.classList.remove("active");

    });


    /* 원하는 장면 표시 */

    const target =
        document.querySelector(
            "#scene" + number
        );


    if(target) {

        target.classList.add("active");

    }


    /* 번호 */

    if(currentNumber) {

        currentNumber.textContent =
            String(number).padStart(2, "0");

    }


    /* 진행 바 */

    if(progressBar) {

        progressBar.style.width =
            (number * 10) + "%";

    }

}


/* =========================================================
   FIRST SCENE RESET
========================================================= */

function resetPoster() {

    scenes.forEach(scene => {

        scene.classList.remove("active");

    });


    const firstScene =
        document.querySelector("#scene1");


    if(firstScene) {

        firstScene.classList.add("active");

    }


    currentScene = 1;


    if(currentNumber) {

        currentNumber.textContent = "01";

    }


    if(progressBar) {

        progressBar.style.width = "10%";

    }

}


/* =========================================================
   START BUTTON
========================================================= */

startButton.addEventListener(
    "click",
    startPoster
);


function startPoster() {

    if(started) {

        return;

    }


    started = true;


    /* START 화면 제거 */

    if(startScreen) {

        startScreen.style.display =
            "none";

    }


    /* 처음 장면 */

    resetPoster();


    /* =============================================
       MUSIC
    ============================================= */

    if(music) {

        music.volume = 0.8;


        /*
           metadata가 이미 준비됐다면
           바로 34초로 이동
        */

        if(music.readyState >= 1) {

            music.currentTime =
                MUSIC_START;

        }


        /*
           아직 로딩되지 않았다면
           로딩 후 34초로 이동
        */

        else {

            music.addEventListener(

                "loadedmetadata",

                () => {

                    music.currentTime =
                        MUSIC_START;

                },

                { once: true }

            );

        }


        /*
           음악 재생

           실패해도 포스터 애니메이션은
           계속 진행된다.
        */

        const playPromise =
            music.play();


        if(
            playPromise !== undefined
        ) {

            playPromise.catch(error => {

                console.log(
                    "Music error:",
                    error
                );

            });

        }

    }


    /* =============================================
       POSTER TIMER

       음악과 독립적으로 실행
    ============================================= */

    startTime =
        performance.now();


    animationID =
        requestAnimationFrame(
            updatePoster
        );

}


/* =========================================================
   POSTER TIMER
========================================================= */

function updatePoster(now) {

    if(!started) {

        return;

    }


    /*
       포스터 시작 후
       몇 초가 지났는지 계산
    */

    const elapsed =

        (now - startTime)
        /
        1000;


    /*
       현재 장면 찾기
    */

    let targetScene = 1;


    for(
        let i = 0;
        i < timeline.length;
        i++
    ) {

        if(
            elapsed
            >=
            timeline[i].time
        ) {

            targetScene =
                timeline[i].scene;

        }

    }


    showScene(
        targetScene
    );


    /*
       56초가 되기 전까지
       계속 진행
    */

    if(elapsed < 56) {

        animationID =
            requestAnimationFrame(
                updatePoster
            );

    }

    else {

        /*
           마지막은 10번에서 정지
        */

        showScene(10);


        /*
           음악 정지
        */

        if(music) {

            music.pause();

        }


        cancelAnimationFrame(
            animationID
        );

    }

}


/* =========================================================
   SCENE 07
   PLAYER MOUSE
========================================================= */

if(scene7) {

    scene7.addEventListener(

        "mousemove",

        event => {


            if(currentScene !== 7) {

                return;

            }


            const rect =
                scene7
                .getBoundingClientRect();


            const x =
                event.clientX
                -
                rect.left;


            const y =
                event.clientY
                -
                rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            /* 커서 이동 */

            if(cursorIcon) {

                cursorIcon.style.left =
                    x + "px";


                cursorIcon.style.top =
                    y + "px";

            }


            /* 세계 이동 */

            const moveX =

                (x - centerX)
                *
                -0.025;


            const moveY =

                (y - centerY)
                *
                -0.025;


            if(playerWorld) {

                playerWorld.style.transform =

                    "scale(1.05) " +

                    "translate(" +

                    moveX + "px," +

                    moveY + "px)";

            }

        }

    );

}


/* =========================================================
   SCENE 07
   CLICK
========================================================= */

if(scene7) {

    scene7.addEventListener(

        "click",

        event => {


            if(currentScene !== 7) {

                return;

            }


            /* WORLD SHAKE */

            if(playerWorld) {

                playerWorld.animate(

                    [

                        {

                            transform:
                                "scale(1.05)"

                        },

                        {

                            transform:
                                "scale(1.08) translate(8px,-5px)",

                            filter:
                                "contrast(1.5)"

                        },

                        {

                            transform:
                                "scale(1.05) translate(-5px,4px)",

                            filter:
                                "contrast(1)"

                        }

                    ],

                    {

                        duration: 300,

                        easing:
                            "steps(2)"

                    }

                );

            }


            createPixel(event);

        }

    );

}


/* =========================================================
   CREATE PIXEL
========================================================= */

function createPixel(event) {

    const rect =
        scene7
        .getBoundingClientRect();


    const pixel =
        document.createElement(
            "div"
        );


    pixel.className =
        "player-pixel";


    pixel.style.left =

        (
            event.clientX
            -
            rect.left
        )
        +
        "px";


    pixel.style.top =

        (
            event.clientY
            -
            rect.top
        )
        +
        "px";


    scene7.appendChild(
        pixel
    );


    pixel.animate(

        [

            {

                opacity: 1,

                transform:
                    "translate(-50%,-50%) scale(1)"

            },

            {

                opacity: .8,

                transform:
                    "translate(-50%,-50%) scale(1.8)"

            },

            {

                opacity: 0,

                transform:
                    "translate(-50%,-50%) scale(3)"

            }

        ],

        {

            duration: 550,

            fill: "forwards",

            easing:
                "steps(3)"

        }

    );


    setTimeout(

        () => {

            pixel.remove();

        },

        600

    );

}


/* =========================================================
   DEBUG

   1~9 = 해당 장면
   0   = Scene 10
========================================================= */

window.addEventListener(

    "keydown",

    event => {


        if(
            event.key >= "1"
            &&
            event.key <= "9"
        ) {

            showScene(
                Number(event.key)
            );

        }


        if(event.key === "0") {

            showScene(10);

        }

    }

);