const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 18 + 12;

    heart.style.fontSize = size + "px";

    const duration = Math.random() * 6 + 8;

    heart.style.animationDuration = duration + "s";

    heart.style.opacity = Math.random() * 0.3 + 0.1;

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

setInterval(createHeart, 350);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold:0.2
});

document.querySelectorAll(".fade").forEach((el) => {

    observer.observe(el);

});

const memories = {

    smile: {
        title: "❤️ Your Smile",
        text: "Every time you smile, it somehow makes everything around you feel lighter. It's one of those things you probably don't even realize about yourself, but I'll never stop admiring it."
    },

    laugh: {
        title: "😂 Your Laugh",
        text: "Your laugh is contagious. There were moments I found myself laughing simply because you were laughing, and somehow those became some of my favorite memories."
    },

    talks: {
        title: "🌙 Late Night Talks",
        text: "No matter how long the day had been, talking to you always became the best part of it. Those conversations are memories I'll always treasure."
    },

    care: {
        title: "🫂 The Way You Care",
        text: "The way you care about the people you love says everything about the person you are. It's one of the many reasons I admire you."
    },

    eyes: {
        title: "👀 Your Eyes",
        text: "Sometimes your eyes said things that words never could. They carried kindness, comfort and a warmth that always made me feel at home."
    },

    kindness: {
        title: "✨ Your Kindness",
        text: "Your kindness isn't loud. It's in the little things you do without expecting anything back, and that's what makes it so beautiful."
    },

    voice: {
        title: "🎵 Your Voice",
        text: "There were days when hearing your voice was enough to make everything feel okay again. It's a comfort I'll always cherish."
    },

    you: {
        title: "❤️ Everything That Makes You... You",
        text: "It's impossible to fit everything I love about you into one message. It's every little habit, every smile, every conversation, every memory and every piece of you that made me fall in love."
    }

};

const title = document.getElementById("memory-title");
const text = document.getElementById("memory-text");

document.querySelectorAll(".memory-btn").forEach(button => {

    button.addEventListener("click", () => {

        const memory = memories[button.dataset.memory];

        title.textContent = memory.title;
        text.textContent = memory.text;

    });

});


const letters = {

    smile: `
        <p>
        <br><br>

        If you're reading this, I hope you're smiling already. And if you're not, then let me try to change that, even if it's only for a little while.<br><br>

        One of my favorite things about you has always been your smile. It's the kind of smile that makes an ordinary day feel brighter without even trying. I don't think you realize how much happiness you bring into the lives of the people around you simply by being yourself.<br><br>

        Whenever I think about you, it's impossible not to picture that smile. It reminds me why I fell in love with you in the first place. Your happiness has always mattered to me, and knowing that I've been able to be one of the reasons behind your smile is something I'll always treasure.<br><br>

        If today hasn't been the easiest day, I hope this letter reminds you that you are deeply loved, appreciated and cherished. You deserve every beautiful thing life has to offer, and I hope you never forget that.<br><br>

        So before you close this letter... smile for me. Just once. Because somewhere, I'm smiling too while writing this.<br><br>

        Happy Girlfriend's Day, my love.<br><br>

        Forever yours,<br>
        Ahad ❤️
        </p>
    `,

    miss: `
        <p>
       <br><br>

        If you're opening this letter, then maybe today is one of those days when you wish we were sitting together instead of reading words on a screen.<br><br>

        Missing someone isn't always about the distance between two people. Sometimes it's simply wanting to hear their voice, laugh together, or tell them about the smallest thing that happened during the day. Those little moments become the ones we miss the most.<br><br>

        Whenever you miss me, I hope you remember that some of my happiest memories begin with you. Whether it was our conversations, our jokes, or even something as simple as playing Uno together, those moments became pieces of my life that I'll always treasure.<br><br>

        No matter how far apart we are, you'll always have a place in my thoughts and in my heart. Distance can separate people for a while, but it can never erase the memories they've created together.<br><br>

        Until the next conversation, the next laugh, and the next memory we create... know that you're always in my heart.<br><br>

        Happy Girlfriend's Day, my love.<br><br>

        Forever yours,<br>
        Ahad ❤️
        </p>
    `,

    doubt: `
        <p>
        <br><br>

        If you're reading this because you're doubting yourself, then I want you to stop for a moment and listen to me.<br><br>

        I wish you could see yourself the way I see you. You are stronger than you give yourself credit for, kinder than you realize, and more beautiful than you believe. I've seen your heart, your courage and the way you continue moving forward even when life isn't easy.<br><br>

        Everyone has days where they feel tired, overwhelmed or unsure of themselves. That's completely okay. But please don't let one difficult day convince you that you aren't enough, because you are. You always have been.<br><br>

        Whenever you feel like you're not good enough, remember that there is someone who believes in you without hesitation. Someone who sees your worth even on the days you struggle to see it yourself.<br><br>

        I hope one day you'll look at yourself with the same admiration that I look at you.<br><br>

        Keep believing in yourself, because I'll always believe in you too.<br><br>

        Forever cheering for you,<br>
        Ahad ❤️
        </p>
    `,

    love: `
        <p>
        <br><br>

        If you've opened this letter, then you're asking a question that I don't think words will ever be able to answer completely.<br><br>

        How do you explain a love that grew from the smallest moments? It wasn't one grand event that made me fall for you. It was everything in between. It was our conversations, our laughter, our silly moments, the memories we created, and even that simple game of Uno that unknowingly became the beginning of something so beautiful.<br><br>

        You slowly became someone I couldn't imagine my days without. In my happiest moments, you're the first person I want to tell. In my difficult moments, you're the person I wish was beside me. Somehow, without even realizing it, you became my home.<br><br>

        Loving you has never been about perfection. It's about choosing you every single day, appreciating every little part of who you are, and feeling grateful that life allowed our paths to cross.<br><br>

        Thank you for every smile you've given me, every memory we've created, and every reason you've given me to believe in love a little more.<br><br>

        Happy Girlfriend's Day, my beautiful girl.<br><br>

        I love you today, tomorrow and every day after that.<br><br>

        Forever yours,<br>
        Ahad ❤️
        </p>
    `

};

const modal = document.getElementById("letterModal");
const closeBtn = document.getElementById("closeLetter");
const letterContent = document.getElementById("letterContent");

document.querySelectorAll(".letter").forEach(letter => {

    letter.addEventListener("click", () => {

        const key = letter.dataset.letter;

        letterContent.innerHTML = letters[key];

        modal.classList.add("show");

    });

});

closeBtn.addEventListener("click", () => {

    modal.classList.remove("show");

});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.classList.remove("show");

    }

});


const restartBtn = document.getElementById("restartStory");

restartBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});