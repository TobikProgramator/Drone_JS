document.getElementById('gpsForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const startLat = parseFloat(document.getElementById('startLat').value);
    const startLon = parseFloat(document.getElementById('startLon').value);
    const endLat = parseFloat(document.getElementById('endLat').value);
    const endLon = parseFloat(document.getElementById('endLon').value);
    const pathLength = parseFloat(document.getElementById('pathLength').value);
    const timeOfInterest = parseFloat(document.getElementById('timeOfInterest').value);
    const totalTime = parseFloat(document.getElementById('totalTime').value);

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


function calculateGpsPosition(startLat, startLon, endLat, endLon, totalTime, timeOfInterest) {
    const dx = endLon - startLon; // Směrový vektor v délkovém směru
    const dy = endLat - startLat; // Směrový vektor v šířkovém směru

    const t = timeOfInterest / totalTime; // Poměr času zájmu k celkovému času

    const targetLon = startLon + t * dx; // Cílová zeměpisná délka
    const targetLat = startLat + t * dy; // Cílová zeměpisná šířka

    return { targetLat, targetLon };
}

function formatCoordinates(lat, lon) {
    const latDirection = lat >= 0 ? 'N' : 'S'; // Směr zeměpisné šířky
    const lonDirection = lon >= 0 ? 'E' : 'W'; // Směr zeměpisné délky

    const formattedLat = `${Math.abs(lat).toFixed(7)}${latDirection}`; // Formátovaná zeměpisná šířka
    const formattedLon = `${Math.abs(lon).toFixed(7)}${lonDirection}`; // Formátovaná zeměpisná délka

    return { formattedLat, formattedLon };
}