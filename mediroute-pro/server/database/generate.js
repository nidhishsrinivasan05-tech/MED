/**
 * MediRoute Pro — Massive Dataset Generator
 * Generates 3-year company data: 22 drivers, 15 vehicles, 25 hospitals,
 * 120 deliveries, 20 medical items, 600+ logs, notifications.
 * Run: node database/generate.js > database/data.js
 */

const DRIVERS_RAW = [
    { name: 'Anirudh', avatar: '🚗' }, { name: 'Homelander', avatar: '⚡' },
    { name: 'Superman', avatar: '🦸' }, { name: 'Son Goku', avatar: '🐉' },
    { name: 'Epstein', avatar: '🏎️' }, { name: 'Diddy', avatar: '🎵' },
    { name: 'Vegeta', avatar: '💪' }, { name: 'Tom Cruise', avatar: '🎬' },
    { name: 'Vin Diesel', avatar: '🏁' }, { name: 'Raj Malhotra', avatar: '🛻' },
    { name: 'Kenji Tanaka', avatar: '🚐' }, { name: 'Carlos Rivera', avatar: '🚑' },
    { name: 'Ahmed Hassan', avatar: '🚚' }, { name: 'Liam O\'Brien', avatar: '🏍️' },
    { name: 'Viktor Petrov', avatar: '🚒' }, { name: 'Jean-Pierre Dubois', avatar: '🚙' },
    { name: 'Marco Rossi', avatar: '🏎️' }, { name: 'Yuki Sato', avatar: '🚕' },
    { name: 'Dmitri Volkov', avatar: '🚛' }, { name: 'Arjun Patel', avatar: '🛵' },
    { name: 'Felix Müller', avatar: '🚌' }, { name: 'Kwame Asante', avatar: '🚗' },
];
