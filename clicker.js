// Set game defaults
userPoint = 0;

autoPoint = 0;
autoCost = 10;

pointValue = 1;
pointCost = 10;

// For when the manual clicker button is pressed
function userClick() {
  // Increase points by click value
  userPoint += pointValue;

  // Update everything on page
  refreshStats();
  pointCheck();
}

// For the automatic clicks
function autoClick() {
  // Increase points by click value * number of auto clicks per second
  userPoint += autoPoint*pointValue;

  // Update everything on page
  refreshStats();
  pointCheck();
}

// For when the auto click is increased
function autoIncrease() {
  // Increase clicks per second
  autoPoint++;

  // Remove points from user based on current cost
  userPoint -= autoCost;

  // Update cost of auto clicks
  autoCost = Math.ceil(autoCost * 1.2);

  // Update everything on page
  refreshStats();
  pointCheck();
}

// For when point per click is increased
function pointIncrease() {
  // Increase points per click
  pointValue++;

  // Remove points from user based on current cost
  userPoint -= pointCost;

  // Update cost of auto clicks
  pointCost = Math.ceil(pointCost * 1.2);

  // Update everything on page
  refreshStats();
  pointCheck();
}

// For checking if points are enough for each button
function pointCheck() {
  // Check auto clicks - disable if not enough points
  document.getElementById('autoClick').disabled = autoCost > userPoint ? true : false;

  // Check point per click - disable if not enough points
  document.getElementById('pointPerClick').disabled = pointCost > userPoint ? true : false;
}

// For updating DOM with current stats
function refreshStats() {
  // Update points on screen
  document.getElementById('userPointCount').innerHTML = userPoint.toString()+" Points!";

  // Update clicks per second text
  document.getElementById('autoPointCount').innerHTML = autoPoint.toString()+" Clicks Per Second!";

  // Update points per click text
  document.getElementById('pointClickCount').innerHTML = pointValue.toString()+" Points Per Click!";

  // Update clicks per second button
  document.getElementById('autoClick').innerHTML = "Increase Auto Clicks! - "+autoCost.toString()+" Points";

  // Update points per click button
  document.getElementById('pointPerClick').innerHTML = "Increase Click Value! - "+pointCost.toString()+" Points";
}

refreshStats();
pointCheck();
setInterval("autoClick()", 1000);