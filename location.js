gsap.to("#mapPin",{

    y:-6,

    duration:1.2,

    repeat:-1,

    yoyo:true,

    ease:"power1.inOut"

});

document.querySelector(".mapLink").addEventListener("click",()=>{

    gsap.fromTo("#mapPin",

    {

        scale:1

    },

    {

        scale:0.9,

        duration:.15,

        yoyo:true,

        repeat:1

    });

});