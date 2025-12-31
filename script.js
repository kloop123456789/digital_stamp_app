const imageInput = document.getElementById('imageUpload');
const timestampInput = document.getElementById('timestampInput');
const resetTimeBtn = document.getElementById('resetTimeBtn');
const exifTimeBtn = document.getElementById('exifTimeBtn');
const downloadBtn = document.getElementById('downloadBtn');
const previewImage = document.getElementById('previewImage');
const previewContainer = document.getElementById('previewContainer');
const placeholderText = document.getElementById('placeholderText');
const canvas = document.getElementById('helperCanvas');
const ctx = canvas.getContext('2d');

let currentImage = null; // Store the loaded Image object
let currentFile = null; // Store the raw file object for Exif reading

// Initialize default time
function setNow() {
    const now = new Date();
    updateInputTime(now);
    return now;
}

function updateInputTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const isoString = `${year}-${month}-${day}T${hours}:${minutes}`;
    timestampInput.value = isoString;
}

setNow(); // Set initially

// Event Listeners
imageInput.addEventListener('change', handleImageUpload);
timestampInput.addEventListener('input', updatePreview);
resetTimeBtn.addEventListener('click', () => {
    setNow();
    updatePreview();
});
exifTimeBtn.addEventListener('click', handleExifDetection);
downloadBtn.addEventListener('click', downloadImage);

function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    currentFile = file;

    const reader = new FileReader();
    reader.onload = function (event) {
        const img = new Image();
        img.onload = function () {
            currentImage = img;

            // Try auto-detect immediately if user prefers, currently just manual button
            updatePreview();

            // Show preview, hide placeholder
            previewContainer.style.display = 'block';
            placeholderText.style.display = 'none';
            downloadBtn.disabled = false;
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function handleExifDetection() {
    if (!currentFile) {
        alert("画像をアップロードしてください。");
        return;
    }

    // Using exif-js global 'EXIF'
    if (typeof EXIF === 'undefined') {
        alert("Exifライブラリが読み込まれていません。");
        return;
    }

    EXIF.getData(currentFile, function () {
        const dateTaken = EXIF.getTag(this, "DateTimeOriginal");
        // DateTimeOriginal format: "YYYY:MM:DD HH:MM:SS"

        if (dateTaken) {
            // Convert "YYYY:MM:DD HH:MM:SS" to "YYYY-MM-DDTHH:MM" for input
            const [datePart, timePart] = dateTaken.split(' ');
            const [y, m, d] = datePart.split(':');
            const [hr, min, sec] = timePart.split(':');

            const exifDate = new Date(y, m - 1, d, hr, min, sec);
            updateInputTime(exifDate);
            updatePreview();
            // alert(`撮影日時を適用しました: ${y}/${m}/${d} ${hr}:${min}`);
        } else {
            alert("この画像にはExif情報（撮影日時）が含まれていません。");
        }
    });
}


function getFormattedTimestamp() {
    const dateVal = new Date(timestampInput.value);

    // Check if date is valid
    if (isNaN(dateVal.getTime())) return "YYYYMMDD:HHMM";

    const year = dateVal.getFullYear();
    const month = String(dateVal.getMonth() + 1).padStart(2, '0');
    const day = String(dateVal.getDate()).padStart(2, '0');
    const hours = String(dateVal.getHours()).padStart(2, '0');
    const minutes = String(dateVal.getMinutes()).padStart(2, '0');

    // Format: YYYYMMDD:HHMM
    return `${year}${month}${day}:${hours}${minutes}`;
}

function updatePreview() {
    if (!currentImage) return;

    // Set canvas dimensions to match image
    canvas.width = currentImage.width;
    canvas.height = currentImage.height;

    // Draw original image
    ctx.drawImage(currentImage, 0, 0);

    // Prepare text settings
    const text = getFormattedTimestamp();

    // Auto-scale font size based on image width
    // e.g. 5% of image width
    const fontSize = Math.max(20, Math.floor(currentImage.width * 0.05));

    ctx.font = `${fontSize}px 'Orbitron', monospace`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';

    // Colors and Glow
    const color = '#FF8C00'; // Digital Amber

    // Add text shadow for glow effect
    // We can simulate strong glow by drawing multiple times or just using shadow properties
    ctx.shadowColor = color;
    ctx.shadowBlur = fontSize * 0.5; // Proportional blur
    ctx.fillStyle = color;

    // Position: Bottom right with padding
    const paddingX = currentImage.width * 0.03;
    const paddingY = currentImage.height * 0.03;
    const x = currentImage.width - paddingX;
    const y = currentImage.height - paddingY;

    // Draw text
    ctx.fillText(text, x, y);

    // Also fill again to make core sharper over the blur
    ctx.shadowBlur = 0;
    ctx.fillText(text, x, y);

    // Update preview image
    previewImage.src = canvas.toDataURL('image/jpeg', 0.9);
}

function downloadImage() {
    if (!currentImage) return;

    const link = document.createElement('a');
    link.download = 'stamped_image.jpg';
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
}
