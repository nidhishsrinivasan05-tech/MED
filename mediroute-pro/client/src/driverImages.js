/**
 * Driver profile image mapping.
 * Images stored in /public/images/
 */
export const driverImages = {
    'DRV001': '/images/anirudh.jpeg',      // Anirudh — if missing, uses fallback
    'DRV002': '/images/homelander.jpeg',
    'DRV003': '/images/superman.jpeg',
    'DRV004': '/images/goku.jpeg',         // Son Goku — if missing, uses fallback
    'DRV005': '/images/epstien.jpeg',
    'DRV006': '/images/diddy.jpeg',
    'DRV007': '/images/vegeta.jpeg',
    'DRV008': '/images/tomcruies.jpeg',
    'DRV009': '/images/vindiesel.jpeg',
}

export const LOGO = '/images/logo.jpeg'

export function getDriverImage(driverId) {
    return driverImages[driverId] || null
}
