window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("sm64-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "Mario64/index.html";
        });
    }
});
function hideshowgames() {
    var text = document.querySelector('.passwordtext')
    var tv = text.value;
    if (tv.includes("cheddarandbarbecuewavyandsourcreamandonionequalsathreelayerdipstack")) {
        document.querySelector('.loginscreen').classList.add('hide')
        document.querySelector('.games').classList.add('shown')
        localStorage.setItem("auth","true")
    }
    else {
        if (tv.includes("sigmaskibidi")) {
            console.log("cheddarandbarbecuewavyandsourcreamandonionequalsathreelayerdipstack")
        }
    }
}
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("subway-surfers-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "SubwaySurfers/index.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("bige-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "epsteinclicker/play.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("blif-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "bitlife/index.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("bitp-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "bit-planes/index.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("hollow-knight-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "HollowKnight/index.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("clover-pit-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "CloverPit/index.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("yomi-hustle-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "YOMIHustle/index.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("badpiggies-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "badpiggies/index.html";
        });
    }
});
window.addEventListener("DOMContentLoaded", function () {
    var playButton = document.getElementById("ultrakill-button");

    if (playButton) {
        playButton.addEventListener("click", function () {
            window.location.href = "Ultrakill/index.html";
        });
    }
});

const messages = ["pirates are free!", "schoolwork is high cortisol, brah", "i know you love me", "2027 babbyyy", "mr.stonebrink is opp", "for viltrum", "i know you like the OLD UI", "IS IT BRIGHT ENOUGH?", "Like and subscribe to save triple T", "you just lost the game", "Rule 1. Dont get caught", "idk if i should get back into dexter", "homelander vs omni man", "my name is what?","my name is who?","chica chica slim shady","all this text gon make me blow (jkjk)", "if your in 4th hour rn play biit planes cuz i js added it"];
const randind = Math.floor(Math.random() * messages.length);
document.getElementById("title").innerText = messages[randind];