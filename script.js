const imageInput = document.getElementById('imageUpload');
const timestampInput = document.getElementById('timestampInput');
const resetTimeBtn = document.getElementById('resetTimeBtn');
const downloadBtn = document.getElementById('downloadBtn');
const previewImage = document.getElementById('previewImage');
const previewContainer = document.getElementById('previewContainer');
const placeholderText = document.getElementById('placeholderText');
const canvas = document.getElementById('helperCanvas');
const ctx = canvas.getContext('2d');

let currentImage = null; // Store the loaded Image object

// Initialize default time
function setNow() {
    const now = new Date();
    // datetime-local expects YYYY-MM-DDTHH:mm
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const isoString = `${year}-${month}-${day}T${hours}:${minutes}`;
    timestampInput.value = isoString;
    return now;
}

setNow(); // Set initially

// Event Listeners
imageInput.addEventListener('change', handleImageUpload);
timestampInput.addEventListener('input', updatePreview);
resetTimeBtn.addEventListener('click', () => {
    setNow();
    updatePreview();
});
downloadBtn.addEventListener('click', downloadImage);

function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (event) {
        const img = new Image();
        img.onload = function () {
            currentImage = img;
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
