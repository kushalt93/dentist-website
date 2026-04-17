const track = document.getElementById("slideTrack");

// Clone images for infinite loop
function duplicateContent() {
  const items = Array.from(track.children);
  items.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });
}

duplicateContent();

// Auto scroll
let scrollAmount = 0;

function autoScroll() {
  scrollAmount += 0.5; // speed (adjust if needed)
  track.style.transform = `translateX(-${scrollAmount}px)`;

  // reset scroll for infinite loop
  if (scrollAmount >= track.scrollWidth / 2) {
    scrollAmount = 0;
  }

  requestAnimationFrame(autoScroll);
}

autoScroll();