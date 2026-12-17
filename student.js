function moveScenery() {
  for (let i = 0; i < scenery.building.instances.length; i++) {
    const buildingInstance = scenery.building.instances[i];
    buildingInstance.x += buildingInstance.speedX - currentLevel.speed;

    if (buildingInstance.x + buildingInstance.width < 0) {
      buildingInstance.x = scenery.building.loopWidth;
    }
  }

  for (let i = 0; i < scenery.lamp.instances.length; i++) {
    const lampInstance = scenery.lamp.instances[i];
    lampInstance.x += lampInstance.speedX - currentLevel.speed;

    if (lampInstance.x + lampInstance.width < 0) {
      lampInstance.x = scenery.lamp.loopWidth;
    }
  }
}

function generateLevel() {
  for (let i = 0; i < currentLevel.gameObjects.length; i++) {
    const currentObject = currentLevel.gameObjects[i];
    create(currentObject);
  }
}

function create(obj) {
  if (obj.type === "obstacle") {
    makeObstacle(obj);
  } else if (obj.type === "enemy") {
    makeEnemy(obj);
  } else if (obj.type === "powerup") {
    makePowerup(obj);
  } else if (obj.type === "platform") {
    makePlatform(obj);
  } else if (obj.type === "goal") {
    makeGoal(obj);
  }
}

function filterObjects(type) {
  const matches = [];

  for (let i = 0; i < gameObjects.length; i++) {
    if (gameObjects[i].type === type) {
      matches.push(gameObjects[i]);
    }
  }

  return matches;
}

function moveGameObjects(objectList) {
  for (let i = 0; i < objectList.length; i++) {
    const currentObject = objectList[i];
    currentObject.x += currentObject.speedX - currentLevel.speed;
    currentObject.y += currentObject.speedY;

    if (currentObject.speedY !== 0) {
      if (currentObject.y < currentObject.minY) {
        currentObject.y = currentObject.minY;
        currentObject.speedY *= -1;
      } else if (currentObject.y > currentObject.maxY) {
        currentObject.y = currentObject.maxY;
        currentObject.speedY *= -1;
      }
    }
  }
}

function handleProjectileCollisions() {
  for (let i = 0; i < gameObjects.length; i++) {
    const currentObject = gameObjects[i];

    for (let j = 0; j < projectiles.length; j++) {
      const currentProjectile = projectiles[j];

      if (isCollidingWithProjectile(currentObject, currentProjectile) === true) {
        handleProjectileObjectCollision(j, i);
      }
    }
  }
}

function handleHallebotGenericCollisions() {
  for (let i = 0; i < gameObjects.length; i++) {
    const currentObject = gameObjects[i];

    if (currentObject.type !== "platform") {
      if (isGenericCollision(currentObject) === true) {
        handleHallebotGenericCollision(i);
      }
    }
  }
   if (health <= 0 && currentAnimationType !== animationTypes.frontDeath) {
    currentAnimationType = animationTypes.frontDeath;
    frameIndex = 0;
  }
}

function triggerLevelTransition() {
  currentLevelIndex++;
  gameObjects = [];

  if (currentLevelIndex >= LEVELS.length) {
    currentLevelIndex = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      LEVELS[i].speed += 0.5;
    }
  }

  currentLevel = LEVELS[currentLevelIndex];
  generateLevel();
}