
export function initializeSlider(imageElementId, imageList) {
  const imageEl = document.getElementById(imageElementId);
  if (!imageEl || imageList.length === 0) return;

  let currentIndex = 0;
  imageEl.src = imageList[currentIndex];

  setInterval(() => {
    currentIndex = (currentIndex + 1) % imageList.length;
    imageEl.src = imageList[currentIndex];
  }, 3000);
}
