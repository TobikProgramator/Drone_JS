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
        alert('Invalid GPS coordinates.');
        return;
    }

    const { targetLat, targetLon } = calculateGpsPosition(startLat, startLon, endLat, endLon, totalTime, timeOfInterest);
    const { formattedLat, formattedLon } = formatCoordinates(targetLat, targetLon);

    const resultElement = document.getElementById('result');
    resultElement.innerText = `GPS Coordinates: ${formattedLat}, ${formattedLon}`;

    resultElement.style.animation = 'none';
    resultElement.offsetHeight;
    resultElement.style.animation = null;
});

function calculateTotalTime(startLat, startLon, endLat, endLon) {
    const distance = calculateDistance(startLat, startLon, endLat, endLon);
    const speed = 2; // Konstantní rychlost 2 m/s
    return distance / speed;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // poloměr Země v metrech
    const x = (lon2 - lon1) * Math.cos((lat1 + lat2) / 2 * Math.PI / 180); // rozdíl v zeměpisné délce v radiánech
    const y = (lat2 - lat1); // rozdíl v zeměpisné šířce v radiánech
    return Math.sqrt(x * x + y * y) * R * Math.PI / 180; // vzdálenost mezi dvěma body na povrchu Země
}

function calculateGpsPosition(startLat, startLon, endLat, endLon, totalTime, timeOfInterest) {
    const dx = endLon - startLon; // Směrový vektor v délkovém směru
    const dy = endLat - startLat; // Směrový vektor v šířkovém směru

    const t = timeOfInterest / totalTime; // Poměr času zájmu k celkovému času

    const targetLon = startLon + t * dx; // Cílová zeměpisná délka, parametrická rovnice
    const targetLat = startLat + t * dy; // Cílová zeměpisná šířka, parametrická rovnice

    return { targetLat, targetLon };
}

function formatCoordinates(lat, lon) {
    const latDirection = lat >= 0 ? 'N' : 'S'; // Směr zeměpisné šířky
    const lonDirection = lon >= 0 ? 'E' : 'W'; // Směr zeměpisné délky

    const formattedLat = `${Math.abs(lat).toFixed(7)}${latDirection}`; // Formátovaná zeměpisná šířka
    const formattedLon = `${Math.abs(lon).toFixed(7)}${lonDirection}`; // Formátovaná zeměpisná délka

    return { formattedLat, formattedLon };
}