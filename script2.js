const video = document.getElementById("video");
const captureBtn = document.getElementById("capture-btn");
const photosContainer = document.getElementById("photos");
const timerInput = document.getElementById("timer");

// Access the device camera and stream to video element
navigator.mediaDevices
  .getUserMedia({ video: true })
  .then((stream) => {
    video.srcObject = stream;
  })
  .catch((err) => {
    console.error("Error accessing camera: ", err);
  });

// Capture photo with timer
captureBtn.addEventListener("click", () => {
  let timer = timerInput.value - 1;
  if (timer > 0) {
    captureBtn.disabled = true;
    let countDown = setInterval(() => {
      captureBtn.textContent = `Capture (${timer})`;
      if (timer <= 0) {
        clearInterval(countDown);
        captureBtn.textContent = "Capture";
        captureBtn.disabled = false;
        capturePhoto();
      }
      timer--;
    }, 1000);
  } else {
    capturePhoto();
  }
});

function capturePhoto() {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Draw the current video frame to the canvas
  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataURL = canvas.toDataURL("image/png");

  // Create image list from captured photo
  const photoDiv = document.createElement("div");
  photoDiv.classList.add("photo");

  const img = document.createElement("img");
  img.src = dataURL;
  photoDiv.appendChild(img);

  // Create download button
  const downloadBtn = document.createElement("button");
  downloadBtn.textContent = "Download";
  downloadBtn.addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = dataURL;
    a.download = "spooky-photo.png";
    a.click();
  });

  photoDiv.appendChild(downloadBtn);
  photosContainer.appendChild(photoDiv);
}

// Background image changer - every 20 seconds
const backgrounds = [
  'url("images/halloween-ft.2025.jpg")',
  'url("images/image2.jpg")',
  'url("images/image3.jpeg")',
  'url("images/image4.jpg")',
];

let bgIndex = 0;

setInterval(() => {
  bgIndex = (bgIndex + 1) % backgrounds.length;
  document.body.style.backgroundImage = backgrounds[bgIndex];
}, 20000);

// Set initial background
document.body.style.backgroundImage = backgrounds[0];
