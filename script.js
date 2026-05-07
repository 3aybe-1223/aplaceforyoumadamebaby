const messages = {
  overthinking: {
    title: "😩When you miss me Madame Baby💞",
    text: `Hi Madame Babyyy,

I know your mind gets loud sometimes. I know you replay things, doubt things, mag overthink, and carry worries heavier than you should. But I hope you remember this babyyy, you are loved gently here.

I’m here,  choosing you,  understanding you even on the days you cannot understand yourself. I gugma you kaayu Babe, Ik im stupid but LAB TKA KAAYU, Ik di enough ang words to express how much I love u, but I wholeheartedly love you my love.

Rest your thoughts for a while babe. Let me carry some of the weight with you, you have me baby. I assure you, I wont do and never do such things that can ruin our love and your trust on me.
I will always be with you even in a distance. Im here my babe, Always here only for you.💗 `
  },

  missme: {
    title: "When you miss me",
    text: `If you’re reading this because you miss me, Madame baby, mas giminaw ko kaayu nimoooo!!!.

I hope you can imagine me holding your hand right now, telling you random things HAHA bisan way katawanan, kissing youu, cuddling with youuu, lights off and yk lextimee, our dates and errands.
Legit kaayu, mingawwww gyud kaayu babeeeee

Pero distance, busy days, and silence will never change the place you have in my heart baby. Ikaw ra gyud always and forever and everrrrr..

You’re my favorite person to come home to miMargarette. I miss you the most my Babe! `
  },

  unloved: {
    title: "When you feel lonely",
    text: `Hi babe, if lonely ka ron, I just want you to remember nga you’re never truly alone, okay? Even if hilom ang world or kapoy or mawadan ug gana, keep in mind na its not the end of everything.
Ik dili kaayu ko good ug mga words of wisdom but, cheer up my babeeee, Ik things are hard sometimes, but im always here for you, bisan wa koy matabang but maminaw ko, and ill be there for you, if ever layo ta, im one call away babyyyy...
Ana dba sd ka, everythings gonna be fine, not right away but hinayhinay na ma put into places, if im not mistaken hehe. Pray and hope always My babee, just like what you said to me...

My love for you is so deep baby, and I dont want you to feel alone.
BABYYY, you are worth loving, worth choosing, and worth staying for always 🤍

You are already enough MORE THAT ENOUGHHH PA GANIIII.`
  },

  happy: {
    title: "When you're happy",
    text: `Your happiness is one of my favorite things in this world.

Please keep smiling like that babe haaaa. Keep laughing loudly. Keep talking about the little things you love BABYYY.

You truly deserve moments that feel light, peaceful, and beautiful. Im happy if your happy, I will always cheer and support you Babeee no matter what!
Cute raba ka mo katawa, samot na imong Eyessss mo sparkling siya babeeeeeee.

And i will always find ways to make you happy, those smiles very expensiveeeee, i love youuu, bisan makasapot kog nawng usahay.`
  },

  sleep: {
    title: "Read this before sleeping",
    text: `Before you sleep, please remember you did great today babyy.

Ik its been a long day, you deserve a clap, hug and kissesssss... Imagine im hugging you rn.
Unta ma damguhan ko nimo (good).

I hope your heart rests tonight without carrying heavy.
Always say your prayers before closing your eyes. God hears you babe.
Have a sweetdreams, and Sleepwell Baby.

Sleep peacefully, miMargarette.

I love you💗`
  }
};

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");

function openMessage(type) {
  popup.style.display = "flex";
  popupTitle.innerText = messages[type].title;
  popupText.innerText = messages[type].text;
}

function closeMessage() {
  popup.style.display = "none";
}

window.onclick = function(e) {
  if (e.target == popup) {
    closeMessage();
  }
}

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    musicBtn.innerText = "🎵Pause Music💗";
    playing = true;
  } else {
    music.pause();
    musicBtn.innerText = "🎵Play Music💗";
    playing = false;
  }
});