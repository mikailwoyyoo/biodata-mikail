/* =========================================================
   MIKAIL — DARK STREET / RED FIRE
========================================================= */


/* =========================================================
   LOADER
========================================================= */

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1700);

});



/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn =
    document.getElementById("menuBtn");

const nav =
    document.getElementById("nav");


menuBtn.addEventListener("click", () => {

    nav.classList.toggle("open");

});


document
    .querySelectorAll("nav a")
    .forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

        });

    });



/* =========================================================
   TYPING EFFECT
========================================================= */

const typing =
    document.getElementById("typing");


const words = [

    "WEB DEVELOPER",

    "UI ENTHUSIAST",

    "RPL STUDENT",

    "DATABASE LEARNER",

    "CREATIVE BUILDER"

];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;


function typingEffect() {

    const word =
        words[wordIndex];


    if (!deleting) {

        typing.textContent =
            word.substring(
                0,
                charIndex + 1
            );

        charIndex++;


        if (
            charIndex >= word.length
        ) {

            deleting = true;

            setTimeout(
                typingEffect,
                1500
            );

            return;

        }

    } else {

        typing.textContent =
            word.substring(
                0,
                charIndex - 1
            );

        charIndex--;


        if (charIndex <= 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1)
                % words.length;

        }

    }


    setTimeout(
        typingEffect,
        deleting ? 45 : 90
    );

}


typingEffect();



/* =========================================================
   SCROLL REVEAL
========================================================= */

const reveal =
    document.querySelectorAll(
        ".section"
    );


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target
                        .querySelectorAll(
                            ".section-heading, .skill, .project, .about-main, .about-info, .terminal, .contact-box"
                        )
                        .forEach(
                            (element, index) => {

                                element.classList.add(
                                    "reveal"
                                );

                                setTimeout(() => {

                                    element.classList.add(
                                        "visible"
                                    );

                                }, index * 100);

                            }
                        );

                }

            });

        },

        {
            threshold: .1
        }

    );


reveal.forEach(
    section =>
        revealObserver.observe(section)
);



/* =========================================================
   ACTIVE NAV
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        "nav a"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(section => {

            const top =
                section.offsetTop - 200;

            const height =
                section.offsetHeight;


            if (
                window.scrollY >= top &&
                window.scrollY < top + height
            ) {

                current =
                    section.id;

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            if (
                link.getAttribute("href")
                === "#" + current
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);



/* =========================================================
   CUSTOM CURSOR
========================================================= */

const cursor =
    document.querySelector(
        ".cursor"
    );


document.addEventListener(
    "mousemove",
    event => {

        cursor.style.left =
            event.clientX + "px";

        cursor.style.top =
            event.clientY + "px";

    }
);


document
    .querySelectorAll(
        "a, button, .skill, .project, .profile-frame"
    )
    .forEach(element => {

        element.addEventListener(
            "mouseenter",
            () => {

                cursor.style.width =
                    "42px";

                cursor.style.height =
                    "42px";

                cursor.style.background =
                    "rgba(255,30,30,.08)";

            }
        );


        element.addEventListener(
            "mouseleave",
            () => {

                cursor.style.width =
                    "16px";

                cursor.style.height =
                    "16px";

                cursor.style.background =
                    "transparent";

            }
        );

    });



/* =========================================================
   PROFILE 3D EFFECT
========================================================= */

const profile =
    document.querySelector(
        ".profile-frame"
    );


if (profile) {

    profile.addEventListener(
        "mousemove",
        event => {

            const rect =
                profile.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const rotateY =
                ((x - rect.width / 2)
                / rect.width) * 8;


            const rotateX =
                ((y - rect.height / 2)
                / rect.height) * -8;


            profile.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.02)`;

        }
    );


    profile.addEventListener(
        "mouseleave",
        () => {

            profile.style.transform =
                "rotate(2deg)";

        }
    );

}



/* =========================================================
   PARALLAX RED LIGHT
========================================================= */

window.addEventListener(
    "mousemove",
    event => {

        const x =
            (event.clientX /
            window.innerWidth - .5) * 25;


        const y =
            (event.clientY /
            window.innerHeight - .5) * 25;


        const light1 =
            document.querySelector(
                ".red-light-1"
            );


        const light2 =
            document.querySelector(
                ".red-light-2"
            );


        light1.style.transform =
            `translate(${x}px,${y}px)`;


        light2.style.transform =
            `translate(${-x}px,${-y}px)`;

    }
);



/* =========================================================
   SMOOTH SCROLL
========================================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const id =
                    link.getAttribute(
                        "href"
                    );


                if (
                    id === "#"
                ) {

                    event.preventDefault();

                    return;

                }


                const target =
                    document.querySelector(
                        id
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({
                        behavior:
                            "smooth"
                    });

                }

            }
        );

    });



/* =========================================================
   YEAR
========================================================= */

document.getElementById(
    "year"
).textContent =
    new Date().getFullYear();



/* =========================================================
   RED GLITCH EFFECT
========================================================= */

const heroTitle =
    document.querySelector(
        ".hero h1"
    );


if (heroTitle) {

    setInterval(() => {

        if (
            Math.random() > .85
        ) {

            heroTitle.style.transform =
                "translateX(-2px)";

            setTimeout(() => {

                heroTitle.style.transform =
                    "translateX(2px)";

            }, 50);


            setTimeout(() => {

                heroTitle.style.transform =
                    "translateX(0)";

            }, 100);

        }

    }, 1000);

}