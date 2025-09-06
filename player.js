const tracks = [
  {title: "Track 1", src: "assets/track1.mp3"},
  {title: "Track 2", src: "assets/track2.mp3"},
  {title: "Track 3", src: "assets/track3.mp3"},
  {title: "Track 4", src: "assets/track4.mp3"}
];
let currentTrack = 0;
const audio = new Audio(tracks[currentTrack].src);
const title = document.getElementById("track-title");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const canvas = document.getElementById("visualizer");
const ctx = canvas.getContext("2d");

function loadTrack(i) {
  currentTrack = i;
  audio.src = tracks[i].src;
  title.textContent = tracks[i].title;
  audio.play();
  playBtn.textContent = "⏸️";
}
playBtn.onclick = () => {
  if (audio.paused) { audio.play(); playBtn.textContent = "⏸️"; }
  else { audio.pause(); playBtn.textContent = "▶️"; }
};
nextBtn.onclick = () => loadTrack((currentTrack+1)%tracks.length);
prevBtn.onclick = () => loadTrack((currentTrack-1+tracks.length)%tracks.length);

audio.ontimeupdate = () => {
  progress.value = (audio.currentTime/audio.duration)*100 || 0;
};
progress.oninput = () => {
  audio.currentTime = (progress.value/100)*audio.duration;
};
volume.oninput = () => { audio.volume = volume.value; };

// Visualizador
const audioCtx = new AudioContext();
const source = audioCtx.createMediaElementSource(audio);
const analyser = audioCtx.createAnalyser();
source.connect(analyser);
analyser.connect(audioCtx.destination);
analyser.fftSize = 64;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);

function draw() {
  requestAnimationFrame(draw);
  analyser.getByteFrequencyData(dataArray);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#0f0";
  for (let i=0;i<bufferLength;i++) {
    const h = dataArray[i]/2;
    ctx.fillRect(i*5, canvas.height-h, 3, h);
  }
}
draw();
