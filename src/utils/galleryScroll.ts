export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return (currentIndex + 1) % totalSlides;
}

export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return (currentIndex - 1 + totalSlides) % totalSlides;
}

export function computeTargetScrollLeft(
  slideIndex: number,
  slideWidth: number,
  gap: number,
  maxScrollLeft: number
): number {
  if (maxScrollLeft <= 0 || slideIndex <= 0) return 0;
  const rawLeft = slideIndex * (slideWidth + gap);
  return Math.min(rawLeft, maxScrollLeft);
}
