document.documentElement.style.overflow = "hidden";
document.body.style.overflow = "hidden";

document.addEventListener("touchmove", function (e) {

    if (!started) {

        e.preventDefault();

    }

}, { passive: false });


let started = false;

const music = document.getElementById("bgMusic");

// النجوم
function showSparkles() {

    const container = document.getElementById("sparkles");
    const shapes = ["✦", "✧", "•"];

    for (let i = 0; i < 70; i++) {

        const s = document.createElement("div");

        s.className = "sparkle";
        s.innerHTML = shapes[Math.floor(Math.random() * shapes.length)];

        s.style.left = Math.random() * 100 + "%";
        s.style.top = Math.random() * 100 + "%";
        s.style.fontSize = (5 + Math.random() * 9) + "px";

        container.appendChild(s);

        const moveX = (Math.random() - 0.5) * 20;
        const moveY = (Math.random() - 0.5) * 20;

        gsap.fromTo(s,
            {
                opacity: 0,
                scale: 0.5
            },
            {
                opacity: 1,
                x: moveX,
                y: moveY,
                duration: 0.8,
                delay: Math.random() * 1.2,
                ease: "power2.out"
            }
        );

        gsap.to(s, {
            opacity: 0,
            duration: 1,
            delay: 3,
            onComplete: () => s.remove()
        });

    }

}

document.getElementById("intro").addEventListener("click", function () {

    if (started) return;
    started = true;

    // تشغيل الموسيقى
    music.volume = 0;
    music.play();

    gsap.to(music, {
        volume: 0.4,
        duration: 2
    });

    const tl = gsap.timeline();

    // حركة العريس والعروسة
    tl.to(".groom", {
        right: "9%",
        duration: 3,
        ease: "power2.out"
    }, 0);

    tl.to(".bride", {
        left: "9%",
        duration: 3,
        ease: "power2.out"
    }, 0);

    // انتظار بسيط
    tl.to({}, {
        duration: 0.5
    });

    // النجوم
    tl.call(showSparkles);
    tl.fromTo("#introTitle",
{
    opacity:0,
    scale:.9
},
{
    opacity:1,
    scale:1,
    duration:1.2,
    ease:"power2.out"
});

    // تفضل النجوم
    tl.to({}, {
        duration: 3.5
    });
    tl.to("#introTitle",{

    opacity:0,

    y:-20,

    duration:.8

});

    // اختفاء الشاشة كلها
    tl.to("#intro", {
        opacity: 0,
        duration: 2,
        ease: "power2.inOut"
    });
    tl.set("#intro",{
    display:"none"
});

tl.call(()=>{
    invitationTimeline.play();
});
});