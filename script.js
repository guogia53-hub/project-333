const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) current = section.getAttribute("id");
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
    });
});


const artWorks = [
    {
        img: "https://i.pinimg.com/736x/cf/f0/6f/cff06f416146ca2e466c7e8b01ca6072.jpg",
        title: "Untitled Ink Work",
        desc: "A pure ink wash piece emphasizing the Zen spirit of emptiness and inner tranquility, typical of Gao’s spiritual expression in visual art."
    },
    {
        img: "https://www.alisan.com.hk/files/record/artist/14/La%20Sublimation.jpg",
        title: "La Sublimation",
        desc: "Expresses the soul’s transformation and emotional sublimation, merging Eastern ink tradition with Western abstract spiritual themes."
    },
    {
        img: "https://www.alisan.com.hk/files/record/artist/14/Brightness.jpg",
        title: "Brightness",
        desc: "Symbolizes spiritual light breaking through darkness, representing the artist’s lifelong pursuit of inner freedom and existential clarity."
    },
    {
        img: "https://d3d9mb8xdsbq52.cloudfront.net/s3/250905/120338veo.jpg",
        title: "Moonlit Landscape",
        desc: "Distant mountains under soft moonlight, capturing the quiet solitude of nature and inner peace."
    },
    {
        img: "https://static-assets.artlogic.net/w_1200,c_limit,f_auto,fl_lossy,q_auto/ws-artlogicwebsite2238/usr/images/artworks/main_image_override/10281/miss-1995-ink-on-paper-240x119cm.jpg",
        title: "Silent Shore",
        desc: "A minimal ink landscape evoking stillness and the meditative quality of water and land."
    },
    {
        img: "https://static-assets.artlogic.net/w_1200,c_limit,f_auto,fl_lossy,q_auto/ws-artlogicwebsite2238/usr/images/artworks/main_image_override/12524/9-10-_the_lapse_of_memory_2008_100x100cm.jpg",
        title: "Inner Vision",
        desc: "Abstract spiritual landscape, reflecting the artist’s inner world and philosophical contemplation."
    },
    {
        img: "https://d2onjhd726mt7c.cloudfront.net/images/auction/AF000031/7968/L800/2038.jpg",
        title: "Distant Journey",
        desc: "A lone figure traveling through misty mountains, symbolizing life’s spiritual journey."
    }
];

const exhibitions = [
    {
        img: "https://ni.yam.com/20210125/6e0d5b38-9212-442a-be10-44d66dd6c62f.jpg",
        title: "Asia Art Center",
        desc: "A major retrospective exhibition showcasing Gao Xingjian’s ink paintings spanning two decades, highlighting his spiritual and aesthetic evolution in contemporary Chinese art."
    },
    {
        img: "https://www.trensse.com/wp-content/uploads/2022/12/5R6A0119.jpg",
        title: "Vision Intérieure",
        desc: "Held in Paris, this exhibition explores inner vision and spiritual landscape, presenting works that blend Eastern ink techniques with Western existential thought."
    },
    {
        img: "https://galeriasenda.com/wp-content/uploads/2015/10/Gao-Xingjian-7.jpg",
        title: "Royal Museums of Fine Arts",
        desc: "A prestigious solo exhibition in Belgium, introducing Gao’s philosophical ink art to European audiences and emphasizing his cross-cultural artistic language."
    }
];


const artTrack = document.getElementById('artTrack');
let slideIndex = 0;

let slideWidth = document.querySelector('.art-item').offsetWidth + 28;
const totalSlides = artWorks.length;

function updateSlide() {
    artTrack.style.transform = `translateX(-${slideIndex * slideWidth}px)`;
}
function nextSlide() {
    slideIndex = (slideIndex + 1) % totalSlides;
    updateSlide();
}
function prevSlide() {
    slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
    updateSlide();
}


setInterval(nextSlide, 4000);


const artModal = document.getElementById('artModal');
const modalArtImg = document.getElementById('modalArtImg');
const modalArtInfo = document.getElementById('modalArtInfo');

function openArtModal(index) {
    const item = artWorks[index];
    modalArtImg.src = item.img;
    modalArtInfo.innerHTML = `<h3>${item.title}</h3><p>${item.desc}</p>`;
    artModal.style.display = 'flex';
}
function closeArtModal() {
    artModal.style.display = 'none';
}

const exModal = document.getElementById('exModal');
const modalExImg = document.getElementById('modalExImg');
const modalExInfo = document.getElementById('modalExInfo');

function openExModal(index) {
    const item = exhibitions[index];
    modalExImg.src = item.img;
    modalExInfo.innerHTML = `<h3>${item.title}</h3><p>${item.desc}</p>`;
    exModal.style.display = 'flex';
}
function closeExModal() {
    exModal.style.display = 'none';
}


window.addEventListener('resize', () => {
    slideWidth = document.querySelector('.art-item').offsetWidth + 28;
    updateSlide();
});

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 60; 


function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();


class Particle {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; 
        this.speedX = Math.random() * 0.5 - 0.25; 
        this.speedY = Math.random() * 0.5 - 0.25;  
        this.opacity = Math.random() * 0.5;
        this.fade = Math.random() * 0.01 + 0.005;  
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

       
        this.opacity += this.fade;
        if (this.opacity > 0.7 || this.opacity < 0.1) this.fade = -this.fade;

        
        if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
        if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
    }

   
draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    
    ctx.shadowBlur = 15;
    ctx.shadowColor = "rgba(255, 255, 255, 1)"; 
    
    
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity + 0.3})`; 
    ctx.fill();
}
}


function createParticles() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}


function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

createParticles();
animate();

