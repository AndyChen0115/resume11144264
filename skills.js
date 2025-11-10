
document.addEventListener('DOMContentLoaded', () => {
  const circles = document.querySelectorAll('.skill-circle');
  const FILL_DURATION = 2000;
  const HOLD_DURATION = 2000;
  const CYCLE_DURATION = FILL_DURATION + HOLD_DURATION;

  function updateCircle(circle, angle) {
    circle.style.background = `conic-gradient(
      #0c717e ${angle}deg,
      #f4edea ${angle}deg
    )`;
  }

  function calculateAngle(timestamp, targetAngle) {
    const elapsed = timestamp % CYCLE_DURATION;
    
    if (elapsed < FILL_DURATION) {
      const progress = elapsed / FILL_DURATION;
      return targetAngle * progress;
    }
    
    return targetAngle;
  }

  function animate(timestamp) {
    circles.forEach(circle => {
      const percent = parseFloat(circle.dataset.percent) || 0;
      const targetAngle = percent * 3.6;
      const currentAngle = calculateAngle(timestamp, targetAngle);
      
      updateCircle(circle, currentAngle);
    });

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
});