const songs = [
  {
    song: "./songs/music1.mp3",
    artist: "Aditya Rikhari, Ankita Chhetri",
    title: "Sahiba",
    profile:
      "https://c.saavncdn.com/140/Sahiba-Hindi-2023-20231213191015-500x500.jpg",
  },
  {
    song: "./songs/music2.mp3",
    artist: "vishal M,Raj S",
    title: "pehle bhi mein",
    profile:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNsGo-Vst7FX1Ubqmde2H7nwpXZn3K17QSeQ&s",
  },
  {
    song: "./songs/music3.mp3",
    artist: "Abir,Akansha Negi",
    title: "MARZ",
    profile:
      "https://i.ytimg.com/vi/U7AdDdqJWUg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDxAvwoNHnsgaFmR4GVz3DIiAxOcw",
  },
  {
    song: "./songs/music4.mp3",
    artist: "Tailwinder",
    title: "Pal Pal",
    profile: "https://i.scdn.co/image/ab67616d0000b273236d0c72c9c3cbbfa15dd208",
  },
  {
    song: "./songs/music5.mp3",
    artist: "Tailwinder",
    title: "KAATILANA ",
    profile:
      "https://i.ytimg.com/vi/3E012y-FEV4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAJQ009qveLVxSVrHjP8Ho48abXmA",
  },
  {
    song: "./songs/music6.mp3",
    artist: "Hanumankind",
    title: "Big dawgs ",
    profile:
      "https://i.ytimg.com/vi/hOHKltAiKXQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDZEPhUI_h0SddZSLAPKWL0WzkFyQ",
  },
];
let titles = document.querySelector(".top-left");
let cluster = "";
let aud = new Audio();
let topImage = document.querySelector(".top-right img");
let btcImage = document.querySelector(".btc img");
let textBtmH4 = document.querySelector(".text-bottom-text h4");
let textBtmP = document.querySelector(".text-bottom-text>p");
let forward = document.querySelector(".forward");
let backward = document.querySelector(".backward");
let playPause = document.querySelector(".play-pause-div");
let btmTiming = document.querySelector(".btm-timing");
let currentIndex = 0;
let flag = 1;

function mainFunc() {
  songs.forEach((elem, idx) => {
    cluster += ` <div class="title-container" id="${idx}">
                        <div class="titles">
                            <img src="${elem.profile}"
                                alt="#">
                            <div>
                                <p>${elem.title}</p>
                                <p>${elem.artist}</p>
    
                            </div>
                        </div>
                        <div class="duration">
                             <p id="dur-${idx}">2.33</p>
                        </div>
                    </div>`;
  });
  titles.innerHTML = cluster;

  //load timings

  songs.forEach((elem, idx) => {
    let temp = new Audio(elem.song);

    temp.addEventListener("loadedmetadata", () => {
      let minutes = Math.floor(temp.duration / 60);
      let seconds = Math.floor(temp.duration % 60);
      if (seconds < 10) seconds = "0" + seconds;
      document.querySelector(`#dur-${idx}`).innerHTML = `${minutes}:${seconds}`;
    });
  });

  //play music when clicked in musics

  titles.addEventListener("click", (e) => {
    const box = e.target.closest(".title-container");

    if (box) {
      currentIndex = parseInt(box.id);
      playSong(currentIndex);
    }
  });
}

function playSong(id) {
  aud.src = songs[id].song;
  aud.play();

  // update UI
  document
    .querySelectorAll(".title-container")
    .forEach((item) => item.classList.remove("active"));

  document.querySelectorAll(".title-container")[id].classList.add("active");

  topImage.src = songs[id].profile;
  btcImage.src = songs[id].profile;
  textBtmH4.textContent = songs[id].title;
  textBtmP.textContent = songs[id].artist;
  aud.addEventListener("loadedmetadata", () => {
    let minutes = Math.floor(aud.duration / 60);
    let seconds = Math.floor(aud.duration % 60);
    if (seconds < 10) seconds = "0" + seconds;

    btmTiming.textContent = `${minutes}:${seconds}`;
  });
  playPause.innerHTML = `<i class="ri-pause-circle-line pause"></i>`;
}

forward.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= songs.length) {
    currentIndex = 0; // loop back to first song
  }

  playSong(currentIndex);
});

backward.addEventListener("click", () => {
  if (currentIndex > 0) {
    console.log(currentIndex);
    currentIndex--; // loop back to first song
  }

  playSong(currentIndex);
});

playPause.addEventListener("click", (e) => {
  //   console.log(e);
  if (flag === 0) {
    aud.play();
    playPause.innerHTML = `<i class="ri-pause-circle-line pause"></i>`;
    flag = 1;
  } else {
    aud.pause();
    playPause.innerHTML = `<i class="ri-play-circle-fill play"></i>`;
    flag = 0;
  }
});

titles.addEventListener("wheel", (evnt) => {
  // console.log(evnt.deltaY);
  titles.scrollTop += evnt.deltaY;
});
mainFunc();
