document.getElementById('gpsForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const startLat = parseFloat(document.getElementById('startLat').value);
    const startLon = parseFloat(document.getElementById('startLon').value);
    const endLat = parseFloat(document.getElementById('endLat').value);
    const endLon = parseFloat(document.getElementById('endLon').value);
    const pathLength = parseFloat(document.getElementById('pathLength').value);
    const timeOfInterest = parseFloat(document.getElementById('timeOfInterest').value);
    const totalTime = pathLength / 2; // Using pathLength to calculate totalTime

    if (timeOfInterest > totalTime) {
        alert('Time of Interest cannot be greater than Total Time.');
        return;
    }

    if (startLat < -90 || startLat > 90 || endLat < -90 || endLat > 90 ||
        startLon < -180 || startLon > 180 || endLon < -180 || endLon > 180) {
        alert('Invalid GPS Coordinates.');
        return;
    }

    const { targetLat, targetLon } = calculateGpsPosition(startLat, startLon, endLat, endLon, pathLength, totalTime, timeOfInterest);
    const { finalLat, finalLon } = calculateFinalPositionAfterTurn(targetLat, targetLon, 80);
    const { formattedLat, formattedLon } = formatCoordinates(finalLat, finalLon);

    const resultElement = document.getElementById('result');
    resultElement.innerText = `GPS Coordinates: ${formattedLat}, ${formattedLon}`;

    resultElement.style.animation = 'none';
    resultElement.offsetHeight;
    resultElement.style.animation = null;
});

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // Earth's radius in meters
    const x = (lon2 - lon1) * Math.cos((lat1 + lat2) / 2 * Math.PI / 180); // Difference in longitude in radians
    const y = (lat2 - lat1); // Difference in latitude in radians
    return Math.sqrt(x * x + y * y) * R * Math.PI / 180; // Distance between two points on Earth's surface
}

function calculateGpsPosition(startLat, startLon, endLat, endLon, pathLength, totalTime, timeOfInterest) {
    const distance = calculateDistance(startLat, startLon, endLat, endLon);
    const fractionOfPath = (timeOfInterest / totalTime) * (pathLength / distance);

    const dx = endLon - startLon; // Direction vector in longitude
    const dy = endLat - startLat; // Direction vector in latitude

    const targetLon = startLon + fractionOfPath * dx; // Target longitude, parametric equation
    const targetLat = startLat + fractionOfPath * dy; // Target latitude, parametric equation

    return { targetLat, targetLon };
}

function calculateFinalPositionAfterTurn(targetLat, targetLon, distance) {
    const R = 6371e3; // Earth's radius in meters

    // Convert target coordinates to radians
    const lat1 = targetLat * Math.PI / 180;
    const lon1 = targetLon * Math.PI / 180;

    // Calculate the direction vector (dx, dy)
    const dx = Math.cos(lat1) * Math.cos(lon1);
    const dy = Math.cos(lat1) * Math.sin(lon1);

    // Calculate the perpendicular vector (dy, -dx)
    const perpDx = dy;
    const perpDy = -dx;

    // Calculate the new latitude and longitude
    const lat2 = lat1 + (distance / R) * perpDy;
    const lon2 = lon1 + (distance / R) * perpDx / Math.cos(lat1);

    // Convert back to degrees
    const finalLat = lat2 * 180 / Math.PI;
    const finalLon = lon2 * 180 / Math.PI;

    return { finalLat, finalLon };
}

function formatCoordinates(lat, lon) {
    const latDirection = lat >= 0 ? 'N' : 'S'; // Latitude direction
    const lonDirection = lon >= 0 ? 'E' : 'W'; // Longitude direction

    const formattedLat = `${Math.abs(lat).toFixed(8)}${latDirection}`; // Formatted latitude
    const formattedLon = `${Math.abs(lon).toFixed(8)}${lonDirection}`; // Formatted longitude

    return { formattedLat, formattedLon };
}