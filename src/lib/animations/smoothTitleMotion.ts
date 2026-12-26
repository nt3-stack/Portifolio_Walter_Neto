export function smoothTitleMotion(progress: number) {
  const acceleration = 0.15;
  const deceleration = 0.25;
  const distance = 1 - (acceleration + deceleration) / 2;

  if (progress < acceleration) {
    return (progress * progress) / (2 * acceleration * distance);
  }

  if (progress <= 1 - deceleration) {
    return (progress - acceleration / 2) / distance;
  }

  const ending = progress - (1 - deceleration);
  return (1 - deceleration - acceleration / 2 + ending - (ending * ending) / (2 * deceleration)) / distance;
}
