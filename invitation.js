document.documentElement.style.overflow = "hidden";
document.body.style.overflow = "hidden";

const invitationTimeline = gsap.timeline({ paused: true });

// إظهار شاشة الترحيب
invitationTimeline.set("#welcome", {
    visibility: "visible"
});

invitationTimeline.to("#welcome", {
    opacity: 1,
    duration: 0.8
});

// بداية أماكن الحروف
invitationTimeline.set("#meem", {
    x: 120,
    rotation: 10,
    opacity: 0
});

invitationTimeline.set("#noon", {
    x: -120,
    rotation: -10,
    opacity: 0
});

// دخول حرف م
invitationTimeline.to("#meem", {
    x: 0,
    rotation: 0,
    opacity: 1,
    duration: 1.2,
    ease: "power3.out"
});

// دخول حرف ن
invitationTimeline.to("#noon", {
    x: 0,
    rotation: 0,
    opacity: 1,
    duration: 1.2,
    ease: "power3.out"
}, "-=1");

// يكبروا سنة بسيطة
invitationTimeline.to(".monogram", {
    scale: 1.08,
    duration: .35,
    yoyo: true,
    repeat: 1
});

// استنى ثانية
invitationTimeline.to({}, {
    duration: 1
});

// اختفاء الحرفين
invitationTimeline.to(".monogram", {
    opacity: 0,
    duration: .8
});


invitationTimeline.to("#photoSection",{

    opacity:1,

    duration:1

});
invitationTimeline.from("#couple",{

    scale:.9,

    opacity:0,

    duration:1

});



invitationTimeline.to("#shine",{

    x:"230%",

    duration:1.2,

    ease:"power2.out"

});

invitationTimeline.call(()=>{

    gsap.to("#couple",{

        filter:"blur(4px)",

        duration:.8

    });

});
// السطر الأول

invitationTimeline.to("#quoteText",{

    opacity:1,

    duration:1

});
invitationTimeline.set("#textShine",{

    opacity:1

});

invitationTimeline.to("#textShine",{

    x:"420vw",

    duration:1.2,

    ease:"power2.out"

});

invitationTimeline.set("#textShine",{

    opacity:0,

    x:0

});





invitationTimeline.to("#scrollHint",{

    opacity:1,

    duration:.6

});
document.getElementById("scrollHint").addEventListener("click", () => {

    // تصفير مكان الصفحة
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // فتح السكرول
    document.documentElement.style.overflow = "auto";
    document.body.style.overflow = "auto";

    // إخفاء السهم
    gsap.to("#scrollHint", {
        opacity: 0,
        duration: 0.3
    });

    // خروج شاشة الـ Welcome
    gsap.to("#welcome", {
        y: "-100vh",
        duration: 1,
        ease: "power2.inOut"
    });

    // إظهار سيكشن الدعوة
    gsap.set("#invitationSection", {
        opacity: 1
    });

    gsap.fromTo("#inviteContainer",
{
    y:80,
    opacity:0
},
{
    y:0,
    opacity:1,
    duration:1,
    ease:"power2.out",
    onStart:()=>{
        inviteTl.play();
    }
});
});
const inviteTl = gsap.timeline({ paused: true });

inviteTl.from("#inviteQuote", {
    opacity: 0,
    y: 30,
    duration: 1
});

inviteTl.from(".inviteSmall", {
    opacity: 0,
    y: 20,
    duration: .5
});

inviteTl.from(".inviteTitle", {
    opacity: 0,
    y: 20,
    duration: .6
});

inviteTl.from("#nada", {
    x: -80,
    opacity: 0,
    duration: .8
});

inviteTl.from("#heart", {
    scale: 0,
    opacity: 0,
    duration: .35
});

inviteTl.to("#heart", {
    scale:1.28,
    repeat:1,
    yoyo:true,
    duration:.22,
    ease:"power2.out"
});

inviteTl.from("#mahmoud", {
    x: 80,
    opacity: 0,
    duration: .8
}, "-=0.45");

inviteTl.to("#inviteScrollHint",{

    opacity:1,
    pointerEvents:"auto",
    duration:.6

});
document.getElementById("inviteScrollHint").addEventListener("click", () => {

    document.getElementById("dateSection").scrollIntoView({

        behavior: "smooth"

    });

});


/*كود التاريخ القديم
inviteTl.from(".saveText",{
    opacity:0,
    y:30,
    duration:.7
});

inviteTl.from("#dayNumber",{
    opacity:0,
    scale:.7,
    duration:.8
});

inviteTl.from("#monthName",{
    opacity:0,
    y:20,
    duration:.5
});

inviteTl.from("#yearNumber",{
    opacity:0,
    y:20,
    duration:.5
});

inviteTl.to("#dateScrollHint",{
    opacity:1,
    duration:.5
});

const weddingDate = new Date("July 14, 2026 19:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2,"0");
    document.getElementById("hours").textContent = String(hours).padStart(2,"0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2,"0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);
*/
/*سؤكشن كود تاريخ الدايرة القديم
document.getElementById("revealWrapper").addEventListener("click",()=>{

    document.getElementById("revealWrapper").style.pointerEvents="none";

    if(navigator.vibrate){

        navigator.vibrate(15);

    }

 const tl = gsap.timeline();

tl.to("#tapText",{
    scale:0,
    opacity:0,
    duration:.12
})

.to(["#leftCircle","#rightCircle"],{

    rotation:390,

    scale:1.04,

    duration:.75,

    ease:"power2.out"

})

.to({},{
    duration:.08,
})

.to(["#leftCircle","#rightCircle"],{

    x:(i)=> i==0 ? -35 : 35,

    duration:.18,

    ease:"power2.out"

})

.to("#leftCircle",{

    y:260,

    rotation:-8,

    opacity:0,

    duration:.45,

    ease:"power2.in"

},"<")

.to("#rightCircle",{

    y:260,

    rotation:8,

    opacity:0,

    duration:.45,

    ease:"power2.in"

},"<")

.to("#circle",{

    opacity:0,

    duration:.1

},"<")
.set("#dateContent",{

    display:"block"

})

.fromTo("#dateContent",{

    y:-40,

    opacity:0,

    scale:.85

},{

    y:0,

    opacity:1,

    scale:1,

    duration:.65,

    ease:"back.out(1.7)"

});
});
*/

const revealCircle = document.getElementById("revealCircle");

let opened = false;
if(revealCircle){
revealCircle.addEventListener("click",()=>{

    if(opened) return;

    opened = true;

    const tl = gsap.timeline();

    tl.to("#tapText",{

        opacity:0,

        scale:.5,

        duration:.15,

    })

    .fromTo("#flash",

    {

        opacity:0,

        scale:.2

    },

    {

        opacity:.9,

        scale:7,

        duration:.18,

        ease:"power2.out"

    })

    .to("#flash",{

        opacity:0,

        duration:.12,

    })

    .to("#seal",{

        scale:1.05,

        duration:.08,

        yoyo:true,

        repeat:1

    })

    .to("#seal",{

        rotation:540,

        duration:.75,

        ease:"power2.inOut"

    })
    .to("#dots",{
    opacity:0,
    duration:.05
},"<")

    .to("#leftHalf",{
    x:-100,
    duration:.14,
    ease:"power2.out"
})

.to("#rightHalf",{
    x:100,
    duration:.14,
    ease:"power2.out"
},"<")

.set("#revealCircle",{
    display:"none"
})
.set("#dateContent",{
    display:"block"
})

.fromTo("#dateContent",
{
    y:-35,
    opacity:0,
    scale:.88
},
{
    y:0,
    opacity:1,
    scale:1,
    duration:.65,
    ease:"back.out(1.7)"
})

.to("#nextSectionText",{

    opacity:1,

    duration:.5

})

.to("#dateScrollHint",{

    opacity:1,

    duration:.5

},"<");
});
}