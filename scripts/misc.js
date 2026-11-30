const containers=document.querySelectorAll(" .day-container");

containers.forEach(function(container,index){
container.addEventListener("click",function(){
container.classList.toggle("expanded");
});

const leftArrow=container.querySelector(".arrow.left");
const rightArrow=container.querySelector(".arrow.right");

leftArrow.addEventListener("click",function(event){
event.stopPropagation();
container.classList.remove("expanded");
const previousIndex=(index-1+containers.length)%containers.length;
containers[previousIndex].classList.add("expanded");
});

rightArrow.addEventListener("click",function(event){
event.stopPropagation();
container.classList.remove("expanded");
const nextIndex=(index+1)%containers.length;
containers[nextIndex].classList.add("expanded");
});
});


const menuLinks = document.querySelectorAll(".menu a");




const heartImages = [
    "assets/clickhearts/heart1.png",
    "assets/clickhearts/heart2.png",
    "assets/clickhearts/heart3.png",
    "assets/clickhearts/heart4.png",
    "assets/clickhearts/heart5.png",
    "assets/clickhearts/heart6.png",
    "assets/clickhearts/heart7.png",
    "assets/clickhearts/heart8.png",
    "assets/clickhearts/heart9.png",
    "assets/clickhearts/heart10.png"
];

document.addEventListener("click", (e) => {

    const amount = Math.floor(Math.random() * (25 - 10 + 1)) + 10;

    for (let i = 0; i < amount; i++) {

        setTimeout(() => {

            const heart = document.createElement("img");

            heart.src = heartImages[
                Math.floor(Math.random() * heartImages.length)
            ];

            heart.className = "click-heart";

            const x = e.clientX;
            const y = e.clientY;

            heart.style.left = `${x}px`;
            heart.style.top = `${y}px`;

            document.body.appendChild(heart);

            // Random trajectory parameters
            const dx = (Math.random() - 0.5) * 400;
            const dy = (Math.random() - 0.5) * 400;
            const amplitude = 20 + Math.random() * 50;
            const frequency = 3 + Math.random() * 5;
            const phase = Math.random() * Math.PI * 2;
            const rotation = Math.random() * 360;
            const duration = 1000 + Math.random() * 1000;

            const start = performance.now();

            function animate(now) {

                const t = Math.min((now - start) / duration, 1);

                // Sinusoidal trajectory
                const curve = Math.sin(t * frequency * Math.PI * 2 + phase) * amplitude;

                const posX = dx * t + curve;
                const posY = dy * t;

                const scale = 1 - t * 0.5;
                const opacity = 1 - t;

                heart.style.transform = `
                    translate(${posX}px, ${posY}px)
                   
                    scale(${scale})
                `;

                heart.style.opacity = opacity;

                if (t < 1) {
                    requestAnimationFrame(animate);
                } else {
                    heart.remove();
                }
            }

            requestAnimationFrame(animate);

        }, i * 10);
    }
});




// Countdown timer for the wedding date
const weddingDate = new Date("2027-06-24T00:00:00");

function updateCountdown() {
    const now = new Date();
    const difference = weddingDate - now;
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));
    

    document.getElementById("countdown").textContent = "Vi ses om " + days + " dagar!";
}

updateCountdown();
setInterval(updateCountdown, 60000);



const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");
    });
});
