function goTo(page){
    window.location.href = page;
}

function showMessage(text){
    document.getElementById("statusMsg").innerText = text;
}

function check(correctPassword, theme){
    let pass = document.getElementById("pass").value;

    if(pass === correctPassword){
        document.getElementById("content").classList.remove("hidden");

        let music = document.getElementById("music");
        if(music) music.play();

        document.body.className = theme;

        showMessage("🎁 Surprise unlocked 💖");
    } else {
        showMessage("Wrong password 😢");
    }
}

function openGift(){
    document.getElementById("message").classList.remove("hidden");
    showMessage("🎁 Gift opened 💖");
}

function showPhoto(id){
    let element = document.getElementById(id);
    element.classList.remove("hidden");

    let video = element.querySelector("video");
    if(video){
        video.play();
    }

    showMessage("📸 Memory revealed 💕");
}