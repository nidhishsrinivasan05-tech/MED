/**
 * Driver profile image mapping.
 * Images stored in /public/images/
 */
export const driverImages = {
    'DRV001': '/images/anirudh.jpeg',      // Anirudh
    'DRV002': '/images/homelander.jpeg',   // Homelander
    'DRV003': '/images/superman.jpeg',     // Superman
    'DRV004': '/images/goku.jpeg',         // Son Goku
    'DRV005': '/images/epstien.jpeg',      // Epstein
    'DRV006': '/images/diddy.jpeg',        // Diddy
    'DRV007': '/images/vegeta.jpeg',       // Vegeta
    'DRV008': '/images/tomcruies.jpeg',    // Tom Cruise
    'DRV009': '/images/vindiesel.jpeg',    // Vin Diesel
    'DRV010': '/images/woman.jpg',         // Woman
}

export const LOGO = '/images/logo.jpeg'

export function getDriverImage(driverId) {
    return driverImages[driverId] || null
}
