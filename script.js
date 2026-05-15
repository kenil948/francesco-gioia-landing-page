var tl = gsap.timeline()

tl.from("#nav h3", {
    y:-50,
    duration:0.8,
    delay:0.5,
    opacity:0,
    stagger:0.3
})

tl.from("#main h1", {
    x:-500,
    duration:1,
    opacity:0,
    stagger:0.5,
})

tl.from("img", {
    x:100,
    rotate:45,
    opacity:0,
    stagger:0.5,
    duration:0.5
})

tl.from("#footer h4", {
    y:-20,
    duration:0.8,
    opacity:0,
    stagger:0.5
})