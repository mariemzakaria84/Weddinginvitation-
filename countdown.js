document.getElementById("dateScrollHint").addEventListener("click", () => {

    document.getElementById("countdownSection").scrollIntoView({
        behavior: "smooth"
    });

});

const weddingDate = new Date("July 14, 2026 21:30:00").getTime();

let lastDay = "";
let lastHour = "";
let lastMinute = "";
let lastSecond = "";

function pulseCircle(id){

    gsap.fromTo(id,
    {
        scale:1
    },
    {
        scale:1.08,
        duration:.18,
        yoyo:true,
        repeat:1,
        ease:"power2.out"
    });

}

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;

    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2,"0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2,"0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2,"0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2,"0");

    if(lastDay != days){

        pulseCircle("#dayCircle");

        lastDay = days;

    }

    if(lastHour != hours){

        pulseCircle("#hourCircle");

        lastHour = hours;

    }

    if(lastMinute != minutes){

        pulseCircle("#minuteCircle");

        lastMinute = minutes;

    }

    if(lastSecond != seconds){

        pulseCircle("#secondCircle");

        lastSecond = seconds;

    }

}

updateCountdown();

setInterval(updateCountdown,1000);
document.getElementById("dateScrollHint").addEventListener("click", () => {

    document.getElementById("countdownSection").scrollIntoView({

        behavior: "smooth"

    });

});
document.getElementById("countdownScrollHint").addEventListener("click", () => {

    document.getElementById("locationSection").scrollIntoView({

        behavior: "smooth"

    });

});
document.getElementById("countdownScrollHint").addEventListener("click",()=>{

    document.getElementById("locationSection").scrollIntoView({

        behavior:"smooth"

    });

});
gsap.to("#countdownNextText",{

    opacity:1,

    duration:.5

});

gsap.to("#countdownScrollHint",{

    opacity:1,

    duration:.5

});