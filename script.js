/* =========================
   LIVE CLOCK
========================= */

function updateClock() {

    const now = new Date();

    document.getElementById("clock").innerHTML =
    now.toLocaleTimeString();

}

setInterval(updateClock, 1000);

updateClock();

/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle =
document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        themeToggle.innerHTML = "☀";

    }else{

        themeToggle.innerHTML = "🌙";

    }

});

/* =========================
   HERO TYPING EFFECT
========================= */

const heroText =
"Discover Music Beyond Limits";

let i = 0;

function typeEffect(){

    if(i < heroText.length){

        document.getElementById("hero-title").innerHTML +=
        heroText.charAt(i);

        i++;

        setTimeout(typeEffect, 80);

    }

}

typeEffect();

/* =========================
   ANIMATED COUNTERS
========================= */

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const count =
        +counter.innerText;

        const increment =
        target / 100;

        if(count < target){

            counter.innerText =
            Math.ceil(count + increment);

            setTimeout(updateCounter, 20);

        }else{

            counter.innerText = target;

        }

    };

    updateCounter();

});

/* =========================
   PLAYLIST CLICK
========================= */

const cards =
document.querySelectorAll(".card");

const songDetails =
document.querySelector(".song-details");

cards.forEach(card => {

    card.addEventListener("click", () => {

        let playlistName =
        card.querySelector("h3").innerText;

        songDetails.innerHTML =
        "🎵 Now Playing : " + playlistName;

    });

});

/* =========================
   PLAY / PAUSE BUTTON
========================= */

const playBtn =
document.getElementById("playBtn");

let isPlaying = false;

playBtn.addEventListener("click", () => {

    if(!isPlaying){

        playBtn.innerHTML = "⏸";
        isPlaying = true;

    }else{

        playBtn.innerHTML = "▶";
        isPlaying = false;

    }

});

/* =========================
   CATEGORY BUTTON EFFECT
========================= */

const categoryButtons =
document.querySelectorAll(".categories button");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {

            btn.style.background = "#181818";

        });

        button.style.background = "#1db954";

    });

});

/* =========================
   MOOD CARD EFFECT
========================= */

const moods =
document.querySelectorAll(".mood");

moods.forEach(mood => {

    mood.addEventListener("click", () => {

        songDetails.innerHTML =
        "🎧 Mood Selected : " +
        mood.innerText;

    });

});

/* =========================
   EXPLORE BUTTON EFFECT
========================= */

const exploreBtn =
document.querySelector(".explore-btn");

exploreBtn.addEventListener("click", () => {

    document.querySelector(".cards")
    .scrollIntoView({

        behavior:"smooth"

    });

});

/* =========================
   RECENTLY PLAYED EFFECT
========================= */

const recentCards =
document.querySelectorAll(".recent-card");

recentCards.forEach(item => {

    item.addEventListener("click", () => {

        songDetails.innerHTML =
        "🎵 Recently Played : " +
        item.innerText;

    });

});

/* =========================
   WELCOME MESSAGE
========================= */

setTimeout(() => {

    console.log(
    "Welcome to NebulaBeats AI Music Dashboard"
    );

}, 1000);