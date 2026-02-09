// Select Elements
const fileInput = document.getElementById('file-input');
const audioPlayer = document.getElementById('audio-player');
const fileNameDisplay = document.getElementById('file-name');
const dropZone = document.getElementById('drop-zone');
const locationStatus = document.getElementById('location-status');

// ✅ NEW (Assessment Part D)
const statusMessage = document.getElementById('status-message');

// --- Task B2: Geolocation API (EXISTING) ---
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            locationStatus.innerText =
                `Lat: ${pos.coords.latitude.toFixed(2)}, Lon: ${pos.coords.longitude.toFixed(2)}`;
        },
        () => {
            locationStatus.innerText = "Location access denied.";
        }
    );
}

// NEW — Task A2 & C2 (Load saved data)
window.addEventListener('load', () => {
    const savedSong = localStorage.getItem('lastSongName');

    if (savedSong) {
        fileNameDisplay.innerText = `Last played: ${savedSong}`;
        statusMessage.innerText = "Loaded saved song from local storage";
    }

    // Task D1: Offline status
    if (!navigator.onLine) {
        statusMessage.innerText = " Application running in offline mode";
    }
});

// --- Task A1 & D1: Handle Files (EXTENDED) ---
function handleFile(file) {
    if (file && file.type.startsWith('audio/')) {
        const fileURL = URL.createObjectURL(file);
        audioPlayer.src = fileURL;
        fileNameDisplay.innerText = `Playing: ${file.name}`;
        audioPlayer.play(); // Existing behaviour

        //  NEW — Save song info (Task A1 & C1)
        localStorage.setItem('lastSongName', file.name);
        statusMessage.innerText = " Song saved successfully";

    } else {
        alert("Please select a valid audio file.");
    }
}

// Button Click Event (EXISTING)
fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

// Drag and Drop Logic (EXISTING)
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('hover');
});

dropZone.addEventListener('dragleave', () => dropZone.classList.remove('hover'));

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('hover');
    handleFile(e.dataTransfer.files[0]);
});

//  NEW — Task B1 & B2 (Offline Support)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
        .then(() => console.log('Service Worker registered'));
}
