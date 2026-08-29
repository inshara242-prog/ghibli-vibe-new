const vibePack = {
    ghibli1: { 
        wallpaper: "calm-bg.jpg", 
        char: "totoro.jpg", 
        aff: ["💫You are calm like forest🌲", "💫Nature heals you🕊️", "💫You bring peace🍂"],
        quote: "✨The earth has music for those who listen.✨",
        author: "- William Shakespeare",
        songs: [
            {name: "Path of the Wind", link: "https://youtube.com/watch?v=path"},
            {name: "Tonari no Totoro", link: "https://youtube.com/watch?v=totoro"},
            {name: "Me and Totoro", link: "https://youtube.com/watch?v=meand"}
        ]
    },
    ghibli2: { 
        wallpaper: "growth-bg.jpg", 
        char: "howl.jpg",
        aff: ["💫You are magical🪄", "💫Your heart is brave💪", "💫Love makes you strong💝"],
        quote: "✨The only person you are destined to become is the person you decide to be.✨",
        author: "- Ralph Waldo Emerson",
        songs: [
            {name: "Merry Go Round", link: "https://youtube.com/watch?v=merry"},
            {name: "The Moving Castle", link: "https://youtube.com/watch?v=castle"},
            {name: "Sophie's Theme", link: "https://youtube.com/watch?v=sophie"}
        ]
    },
    ghibli3: { 
        wallpaper: "sunshine-bg.jpg", 
        char: "jack.jpg",
        aff: ["💫You are resilient🥀", "💫You never give up🦁", "💫Magic is in you🧙‍♂️"],
        quote: "✨Some people are like sunshine in human form. They walk into your life and everything feels a little softer, a little warmer, a little more possible.✨",
        author: "- Jhon Strelecky",
        songs: [
            {name: "One Summer's Day", link: "https://youtube.com/watch?v=summer"},
            {name: "Spirited Away", link: "https://youtube.com/watch?v=spirited"},
            {name: "Dragon Boy", link: "https://youtube.com/watch?v=dragon"}
        ]
    },
    ghibli4: { 
        wallpaper: "energy-bg.jpg", 
        char: "tony.jpg",
        aff: ["💫You are independent💎", "💫You can fly high🕊️", "💫Your dreams are valid🪄"],
        quote: "✨The soul that moves in a world of its own creation is always full of vibrant energy.✨",
        author: "- Sri Aurobindo",
        songs: [
            {name: "A Town With An Ocean View", link: "https://youtube.com/watch?v=town"},
            {name: "Flying", link: "https://youtube.com/watch?v=flying"},
            {name: "Kiki's Delivery", link: "https://youtube.com/watch?v=kiki"}
        ]
    }
};

let selectedVibe;

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function randomVibe() {
    const keys = Object.keys(vibePack);
    selectedVibe = keys[Math.floor(Math.random() * keys.length)];
}

function uploadPhoto(event) {
    const file = event.target.files[0];
    if(!file) return;
    randomVibe();
    const data = vibePack[selectedVibe];
    document.getElementById('wallpaperImg').src = data.wallpaper;
    document.getElementById('downloadWallpaper').href = data.wallpaper;
    showPage('page2');
}

function goToPage3(){
    const data = vibePack[selectedVibe];
    document.getElementById('ghibliChar').src = data.char;
    document.getElementById('aff1').innerText = "1. " + data.aff[0];
    document.getElementById('aff2').innerText = "2. " + data.aff[1];
    document.getElementById('aff3').innerText = "3. " + data.aff[2];
    document.getElementById('quote').innerText = `"${data.quote}"`;
    document.getElementById('author').innerText = data.author;
    document.getElementById('song1').innerText = "🎵 " + data.songs[0].name;
    document.getElementById('song1').href = data.songs[0].link;
    document.getElementById('song2').innerText = "🎵 " + data.songs[1].name;
    document.getElementById('song2').href = data.songs[1].link;
    document.getElementById('song3').innerText = "🎵 " + data.songs[2].name;
    document.getElementById('song3').href = data.songs[2].link;
    showPage('page3');
}

function goToPage4(){ showPage('page4'); }
function goToPage1(){ showPage('page1'); }

showPage('page1');

// Music autoplay fix
document.addEventListener('click', () => {
    document.getElementById('bgMusic').play();
});
