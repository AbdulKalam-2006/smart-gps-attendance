// Haversine formula to calculate distance in metres between two lat/lng coordinates
export function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth radius in metres
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function getCurrentPositionHighAccuracy() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('GPS signal unavailable: Geolocation is not supported by this browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          timestamp: pos.timestamp,
        });
      },
      (err) => {
        if (err.code === 1) {
          reject(new Error('Location permission denied. Please allow location access in your browser.'));
        } else if (err.code === 2) {
          reject(new Error('GPS signal unavailable. Please check your device location settings.'));
        } else {
          reject(new Error('Location request timed out. Please retry.'));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  });
}

export function evaluateGeofence(userLoc, officeSettings) {
  const distance = calculateHaversineDistance(
    userLoc.latitude,
    userLoc.longitude,
    Number(officeSettings.latitude),
    Number(officeSettings.longitude)
  );
  const accuracyOk = userLoc.accuracy <= Number(officeSettings.maxAccuracy);
  const insideRadius = distance <= Number(officeSettings.radius);

  let error = null;
  if (!accuracyOk) {
    error = `GPS accuracy insufficient (${Math.round(userLoc.accuracy)}m). Required: ${officeSettings.maxAccuracy}m or better.`;
  } else if (!insideRadius) {
    error = `You are outside the authorized office area (${Math.round(distance)}m away; limit is ${officeSettings.radius}m).`;
  }

  return {
    distance: Math.round(distance),
    accuracy: Math.round(userLoc.accuracy),
    accuracyOk,
    insideRadius,
    valid: accuracyOk && insideRadius,
    error,
  };
}
