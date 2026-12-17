// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  sky: {
    imageUrl: "images/backgrounds/sky.png",
    loopWidth: 0,
    instances: [{ x: 0, y: 350, width: 1400, height: 350 }],
  },
  ground: {
    imageUrl: "images/backgrounds/ground.png",
    loopWidth: 0,
    instances: [{ x: 0, y: 400, width: 1400, height: 50 }],
  },
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 400, width: 100, height: 300, speedX: -2 },
      { x: 850, width: 180, height: 260, speedX: -2 },
      { x: 1250, width: 130, height: 340, speedX: -2 },
      { x: 1650, width: 220, height: 220, speedX: -2 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 700, width: 50, height: 150, speedX: 0 },
      { x: 1100, width: 65, height: 180, speedX: -1 },
      { x: 1550, width: 45, height: 130, speedX: -1 },
    ],
  },
}
