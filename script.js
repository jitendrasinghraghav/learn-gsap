// gsap.to(".box",{
//     x:1020,
//     duration:2,
//     delay: 1,
//     backgroundColor: "green",
    
//     rotate: 360
// })

// gsap.from(".box1",{
//     x:1020,
//     duration:2,
//     delay: 3,
//     backgroundColor: "green",
    
//     rotate: 360
// })

let tl = gsap.timeline();

// tl.to(".box",{
//     x:1020,
//     duration:2,
//     delay: 1,
//     backgroundColor: "green",
//     repeat: -1,
//     rotate: 360,
//     yoyo: 1

// })

// tl.from(".box1",{
//     x:1020,
//     duration:2,
    
//     backgroundColor: "green",
//     repeat: -1,
//     rotate: 360,
//     yoyo: 1
// })

tl.from("h2",{
    y: -30,
    duration: 1,
    opacity: 0,
    repeat: -1,
    yoyo: 0.5
})

tl.from("h4",{
    x: 30,
    duration: 1,
    opacity: 0,
    stagger: 0.5
})

tl.from(".techno h1",{
scale:0,
opacity:0,
duration: 2,
// repeat: -1,
// yoyo: 1
})

gsap.from("#page2 .box",{
    scale: 0,
    opacity: 0,
    rotate: 720,

    // repeat: -1,
    duration: 2,
    // scrollTrigger: "#page2 .box",
    scrollTrigger: {
        trigger: "#page2",
        scroller: "body",
        // markers: "true",
        // start: "top 60%",
        scrub: true,
    },
    
});

console.log(`Hello 
    
    
    
    
    
    world test`)