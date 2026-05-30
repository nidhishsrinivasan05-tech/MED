/**
 * MediRoute Pro — Production Database (Auto-Generated)
 * 2026-05-28T22:35:52.960Z
 * 15 users | 9 drivers | 12 vehicles
 * 10 hospitals | 20 inventory items
 * 30 deliveries | 50 logs | 30 notifications
 */

export const users = [
  {
    "id": "U001",
    "username": "admin",
    "role": "admin",
    "name": "System Administrator",
    "avatar": "👑"
  },
  {
    "id": "U002",
    "username": "anirudh",
    "role": "driver",
    "name": "Anirudh",
    "driverId": "DRV001",
    "avatar": "🚗"
  },
  {
    "id": "U003",
    "username": "homelander",
    "role": "driver",
    "name": "Homelander",
    "driverId": "DRV002",
    "avatar": "⚡"
  },
  {
    "id": "U004",
    "username": "superman",
    "role": "driver",
    "name": "Superman",
    "driverId": "DRV003",
    "avatar": "🦸"
  },
  {
    "id": "U005",
    "username": "songoku",
    "role": "driver",
    "name": "Son Goku",
    "driverId": "DRV004",
    "avatar": "🐉"
  },
  {
    "id": "U006",
    "username": "epstein",
    "role": "driver",
    "name": "Epstein",
    "driverId": "DRV005",
    "avatar": "🏎️"
  },
  {
    "id": "U007",
    "username": "diddy",
    "role": "driver",
    "name": "Diddy",
    "driverId": "DRV006",
    "avatar": "🎵"
  },
  {
    "id": "U008",
    "username": "vegeta",
    "role": "driver",
    "name": "Vegeta",
    "driverId": "DRV007",
    "avatar": "💪"
  },
  {
    "id": "U009",
    "username": "tomcruise",
    "role": "driver",
    "name": "Tom Cruise",
    "driverId": "DRV008",
    "avatar": "🎬"
  },
  {
    "id": "U010",
    "username": "vindiesel",
    "role": "driver",
    "name": "Vin Diesel",
    "driverId": "DRV009",
    "avatar": "🏁"
  },
  {
    "id": "U011",
    "username": "pitie",
    "role": "hospital",
    "name": "Hôpital Pitié-Salpêtrière",
    "hospitalId": "H001",
    "avatar": "🏥"
  },
  {
    "id": "U012",
    "username": "necker",
    "role": "hospital",
    "name": "Hôpital Necker-Enfants Malades",
    "hospitalId": "H002",
    "avatar": "🏥"
  },
  {
    "id": "U013",
    "username": "saintlouis",
    "role": "hospital",
    "name": "Hôpital Saint-Louis",
    "hospitalId": "H003",
    "avatar": "🏥"
  },
  {
    "id": "U014",
    "username": "cochin",
    "role": "hospital",
    "name": "Hôpital Cochin",
    "hospitalId": "H004",
    "avatar": "🏥"
  },
  {
    "id": "U015",
    "username": "pompidou",
    "role": "hospital",
    "name": "Hôpital Georges-Pompidou",
    "hospitalId": "H005",
    "avatar": "🏥"
  }
];

export const drivers = [
  {
    "id": "DRV001",
    "name": "Anirudh",
    "status": "active",
    "vehicleId": "VEH01",
    "lat": 48.8546,
    "lon": 2.7555,
    "shiftStart": "06:00",
    "shiftEnd": "14:30",
    "rating": 4.8,
    "totalDeliveries": 247,
    "todayDeliveries": 6,
    "hoursWorked": 8,
    "avatar": "🚗"
  },
  {
    "id": "DRV002",
    "name": "Homelander",
    "status": "active",
    "vehicleId": "VEH02",
    "lat": 48.8129,
    "lon": 2.6613,
    "shiftStart": "06:30",
    "shiftEnd": "15:00",
    "rating": 4.9,
    "totalDeliveries": 312,
    "todayDeliveries": 3,
    "hoursWorked": 7.1,
    "avatar": "⚡"
  },
  {
    "id": "DRV003",
    "name": "Superman",
    "status": "active",
    "vehicleId": "VEH03",
    "lat": 48.8279,
    "lon": 2.7321,
    "shiftStart": "07:00",
    "shiftEnd": "15:30",
    "rating": 5,
    "totalDeliveries": 389,
    "todayDeliveries": 6,
    "hoursWorked": 6.7,
    "avatar": "🦸"
  },
  {
    "id": "DRV004",
    "name": "Son Goku",
    "status": "delivering",
    "vehicleId": "VEH04",
    "lat": 48.8663,
    "lon": 2.738,
    "shiftStart": "07:00",
    "shiftEnd": "16:00",
    "rating": 4.7,
    "totalDeliveries": 198,
    "todayDeliveries": 5,
    "hoursWorked": 9,
    "avatar": "🐉"
  },
  {
    "id": "DRV005",
    "name": "Epstein",
    "status": "active",
    "vehicleId": "VEH05",
    "lat": 48.8102,
    "lon": 2.6058,
    "shiftStart": "07:30",
    "shiftEnd": "16:00",
    "rating": 4.5,
    "totalDeliveries": 156,
    "todayDeliveries": 3,
    "hoursWorked": 8.9,
    "avatar": "🏎️"
  },
  {
    "id": "DRV006",
    "name": "Diddy",
    "status": "on_break",
    "vehicleId": "VEH06",
    "lat": 48.8274,
    "lon": 2.6882,
    "shiftStart": "08:00",
    "shiftEnd": "16:30",
    "rating": 4.6,
    "totalDeliveries": 134,
    "todayDeliveries": 7,
    "hoursWorked": 5.4,
    "avatar": "🎵"
  },
  {
    "id": "DRV007",
    "name": "Vegeta",
    "status": "active",
    "vehicleId": "VEH07",
    "lat": 48.8583,
    "lon": 2.6428,
    "shiftStart": "06:00",
    "shiftEnd": "14:00",
    "rating": 4.9,
    "totalDeliveries": 298,
    "todayDeliveries": 2,
    "hoursWorked": 5.1,
    "avatar": "💪"
  },
  {
    "id": "DRV008",
    "name": "Tom Cruise",
    "status": "delivering",
    "vehicleId": "VEH08",
    "lat": 48.8534,
    "lon": 2.7246,
    "shiftStart": "06:30",
    "shiftEnd": "15:00",
    "rating": 4.7,
    "totalDeliveries": 221,
    "todayDeliveries": 7,
    "hoursWorked": 6.7,
    "avatar": "🎬"
  },
  {
    "id": "DRV009",
    "name": "Vin Diesel",
    "status": "active",
    "vehicleId": "VEH09",
    "lat": 48.8521,
    "lon": 2.7083,
    "shiftStart": "07:00",
    "shiftEnd": "15:30",
    "rating": 4.8,
    "totalDeliveries": 267,
    "todayDeliveries": 4,
    "hoursWorked": 6.3,
    "avatar": "🏁"
  }
];

export const vehicles = [
  {
    "id": "VEH01",
    "name": "Renault Kangoo ZE",
    "type": "small",
    "capacity": 650,
    "fuel": 0.1,
    "co2": 0,
    "speed": 40,
    "range": 270,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH02",
    "name": "Peugeot Boxer L2H2",
    "type": "medium",
    "capacity": 1400,
    "fuel": 0.29,
    "co2": 293,
    "speed": 34,
    "range": 640,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH03",
    "name": "Mercedes Sprinter 519",
    "type": "large",
    "capacity": 3500,
    "fuel": 0.38,
    "co2": 380,
    "speed": 30,
    "range": 520,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH04",
    "name": "Citroën ë-Berlingo",
    "type": "small",
    "capacity": 800,
    "fuel": 0.1,
    "co2": 0,
    "speed": 40,
    "range": 275,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH05",
    "name": "Iveco Daily 35S",
    "type": "large",
    "capacity": 4200,
    "fuel": 0.42,
    "co2": 410,
    "speed": 28,
    "range": 480,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH06",
    "name": "Fiat Ducato L3",
    "type": "medium",
    "capacity": 1600,
    "fuel": 0.31,
    "co2": 305,
    "speed": 32,
    "range": 600,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH07",
    "name": "Renault Master ZE",
    "type": "medium",
    "capacity": 1200,
    "fuel": 0.12,
    "co2": 0,
    "speed": 38,
    "range": 200,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH08",
    "name": "VW Crafter 35",
    "type": "large",
    "capacity": 3000,
    "fuel": 0.36,
    "co2": 360,
    "speed": 31,
    "range": 550,
    "status": "maintenance",
    "coldChain": true
  },
  {
    "id": "VEH09",
    "name": "Nissan e-NV200",
    "type": "small",
    "capacity": 700,
    "fuel": 0.09,
    "co2": 0,
    "speed": 42,
    "range": 280,
    "status": "active",
    "coldChain": false
  },
  {
    "id": "VEH10",
    "name": "Ford Transit Custom",
    "type": "medium",
    "capacity": 1300,
    "fuel": 0.28,
    "co2": 280,
    "speed": 35,
    "range": 650,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH11",
    "name": "MAN TGE 3.140",
    "type": "large",
    "capacity": 3800,
    "fuel": 0.4,
    "co2": 395,
    "speed": 29,
    "range": 500,
    "status": "active",
    "coldChain": true
  },
  {
    "id": "VEH12",
    "name": "Toyota Proace Electric",
    "type": "small",
    "capacity": 750,
    "fuel": 0.11,
    "co2": 0,
    "speed": 41,
    "range": 260,
    "status": "active",
    "coldChain": true
  }
];

export const hospitals = [
  {
    "id": "H001",
    "name": "Hôpital Pitié-Salpêtrière",
    "address": "47 Bd de l'Hôpital, Paris 75013",
    "phone": "+33 1 42 16 00 00",
    "email": "logistique@pitie.aphp.fr",
    "lat": 48.838,
    "lon": 2.365,
    "priority": "high",
    "contact": "Dr. Jean-Marc Tréluyer"
  },
  {
    "id": "H002",
    "name": "Hôpital Necker-Enfants Malades",
    "address": "149 Rue de Sèvres, Paris 75015",
    "phone": "+33 1 44 49 40 00",
    "email": "pharmacie@necker.aphp.fr",
    "lat": 48.846,
    "lon": 2.315,
    "priority": "high",
    "contact": "Dr. Marie Desmarest"
  },
  {
    "id": "H003",
    "name": "Hôpital Saint-Louis",
    "address": "1 Avenue Claude Vellefaux, Paris 75010",
    "phone": "+33 1 42 49 49 49",
    "email": "supply@saintlouis.aphp.fr",
    "lat": 48.874,
    "lon": 2.369,
    "priority": "medium",
    "contact": "Dr. Philippe Morel"
  },
  {
    "id": "H004",
    "name": "Hôpital Cochin",
    "address": "27 Rue du Faubourg Saint-Jacques, Paris 75014",
    "phone": "+33 1 58 41 41 41",
    "email": "supply@cochin.aphp.fr",
    "lat": 48.837,
    "lon": 2.339,
    "priority": "medium",
    "contact": "Dr. Isabelle Durand"
  },
  {
    "id": "H005",
    "name": "Hôpital Georges-Pompidou",
    "address": "20 Rue Leblanc, Paris 75015",
    "phone": "+33 1 56 09 20 00",
    "email": "logistique@hegp.aphp.fr",
    "lat": 48.839,
    "lon": 2.273,
    "priority": "high",
    "contact": "Dr. Laurent Fabre"
  },
  {
    "id": "H006",
    "name": "Hôpital Beaujon",
    "address": "100 Bd du Général Leclerc, Clichy 92110",
    "phone": "+33 1 40 87 50 00",
    "email": "pharmacie@beaujon.aphp.fr",
    "lat": 48.904,
    "lon": 2.306,
    "priority": "medium",
    "contact": "Dr. Sophie Girard"
  },
  {
    "id": "H007",
    "name": "Hôpital Henri-Mondor",
    "address": "51 Av du Maréchal de Lattre, Créteil 94010",
    "phone": "+33 1 49 81 21 11",
    "email": "supply@mondor.aphp.fr",
    "lat": 48.79,
    "lon": 2.451,
    "priority": "high",
    "contact": "Dr. François Lemoine"
  },
  {
    "id": "H008",
    "name": "Hôpital Robert-Debré",
    "address": "48 Bd Sérurier, Paris 75019",
    "phone": "+33 1 40 03 20 00",
    "email": "logistique@robertdebre.aphp.fr",
    "lat": 48.879,
    "lon": 2.401,
    "priority": "medium",
    "contact": "Dr. Claire Fontaine"
  },
  {
    "id": "H009",
    "name": "Hôpital Bichat-Claude Bernard",
    "address": "46 Rue Henri Huchard, Paris 75018",
    "phone": "+33 1 40 25 80 80",
    "email": "pharmacie@bichat.aphp.fr",
    "lat": 48.899,
    "lon": 2.328,
    "priority": "high",
    "contact": "Dr. Marc Lefèvre"
  },
  {
    "id": "H010",
    "name": "Hôpital Lariboisière",
    "address": "2 Rue Ambroise Paré, Paris 75010",
    "phone": "+33 1 49 95 65 65",
    "email": "supply@lariboisiere.aphp.fr",
    "lat": 48.881,
    "lon": 2.35,
    "priority": "high",
    "contact": "Dr. Antoine Rousseau"
  }
];

export const medicalItems = [
  {
    "id": "MED01",
    "name": "Surgical Gloves (Nitrile)",
    "quantity": 12000,
    "unit": "pairs",
    "demand": "Too Frequent",
    "expiryHours": 8760,
    "coldChain": false,
    "location": "Warehouse A - Shelf 1",
    "restockLevel": 2000
  },
  {
    "id": "MED02",
    "name": "Syringes 10ml (Sterile)",
    "quantity": 8500,
    "unit": "units",
    "demand": "Too Frequent",
    "expiryHours": 4380,
    "coldChain": false,
    "location": "Warehouse A - Shelf 2",
    "restockLevel": 1500
  },
  {
    "id": "MED03",
    "name": "Face Masks N95",
    "quantity": 15000,
    "unit": "units",
    "demand": "Too Frequent",
    "expiryHours": 2160,
    "coldChain": false,
    "location": "Warehouse A - Shelf 3",
    "restockLevel": 3000
  },
  {
    "id": "MED04",
    "name": "IV Cannulas (20G)",
    "quantity": 3200,
    "unit": "units",
    "demand": "Moderate",
    "expiryHours": 1440,
    "coldChain": false,
    "location": "Warehouse B - Shelf 1",
    "restockLevel": 500
  },
  {
    "id": "MED05",
    "name": "Bandages & Gauze Rolls",
    "quantity": 6000,
    "unit": "rolls",
    "demand": "Moderate",
    "expiryHours": 4380,
    "coldChain": false,
    "location": "Warehouse B - Shelf 2",
    "restockLevel": 1000
  },
  {
    "id": "MED06",
    "name": "Disposable PPE Kits",
    "quantity": 900,
    "unit": "kits",
    "demand": "Moderate",
    "expiryHours": 2160,
    "coldChain": false,
    "location": "Warehouse B - Shelf 3",
    "restockLevel": 200
  },
  {
    "id": "MED07",
    "name": "Digital Thermometer",
    "quantity": 350,
    "unit": "units",
    "demand": "Moderate",
    "expiryHours": 43800,
    "coldChain": false,
    "location": "Warehouse C - Equipment",
    "restockLevel": 50
  },
  {
    "id": "MED08",
    "name": "Stethoscope (Littmann)",
    "quantity": 120,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse C - Equipment",
    "restockLevel": 20
  },
  {
    "id": "MED09",
    "name": "Cotton Rolls (Absorbent)",
    "quantity": 9500,
    "unit": "rolls",
    "demand": "Too Frequent",
    "expiryHours": 8760,
    "coldChain": false,
    "location": "Warehouse A - Shelf 4",
    "restockLevel": 2000
  },
  {
    "id": "MED10",
    "name": "Hand Sanitizer 500ml",
    "quantity": 2200,
    "unit": "bottles",
    "demand": "Too Frequent",
    "expiryHours": 720,
    "coldChain": false,
    "location": "Warehouse A - Shelf 5",
    "restockLevel": 500
  },
  {
    "id": "MED11",
    "name": "Surgical Tape (Micropore)",
    "quantity": 7000,
    "unit": "rolls",
    "demand": "Moderate",
    "expiryHours": 4380,
    "coldChain": false,
    "location": "Warehouse B - Shelf 4",
    "restockLevel": 1000
  },
  {
    "id": "MED12",
    "name": "Urine Collection Bags",
    "quantity": 1800,
    "unit": "units",
    "demand": "Moderate",
    "expiryHours": 2160,
    "coldChain": false,
    "location": "Warehouse B - Shelf 5",
    "restockLevel": 300
  },
  {
    "id": "MED13",
    "name": "Blood Pressure Monitor",
    "quantity": 85,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse C - Equipment",
    "restockLevel": 15
  },
  {
    "id": "MED14",
    "name": "Pulse Oximeter (Fingertip)",
    "quantity": 220,
    "unit": "units",
    "demand": "Moderate",
    "expiryHours": 43800,
    "coldChain": false,
    "location": "Warehouse C - Equipment",
    "restockLevel": 40
  },
  {
    "id": "MED15",
    "name": "Nebulizer Machine",
    "quantity": 45,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse D - Heavy",
    "restockLevel": 10
  },
  {
    "id": "MED16",
    "name": "ECG Machine (12-Lead)",
    "quantity": 12,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse D - Heavy",
    "restockLevel": 3
  },
  {
    "id": "MED17",
    "name": "Infusion Pump (IV)",
    "quantity": 38,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse D - Heavy",
    "restockLevel": 8
  },
  {
    "id": "MED18",
    "name": "Defibrillator (AED)",
    "quantity": 18,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse D - Heavy",
    "restockLevel": 5
  },
  {
    "id": "MED19",
    "name": "MRI Machine (Portable)",
    "quantity": 3,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse D - Imaging",
    "restockLevel": 1
  },
  {
    "id": "MED20",
    "name": "CT Scanner (Mobile)",
    "quantity": 2,
    "unit": "units",
    "demand": "Rare",
    "expiryHours": 87600,
    "coldChain": false,
    "location": "Warehouse D - Imaging",
    "restockLevel": 1
  }
];

export const deliveries = [
  {
    "id": "DEL001",
    "hospitalId": "H001",
    "hospitalName": "Hôpital Pitié-Salpêtrière",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "vehicleId": "VEH01",
    "items": [
      "Surgical Gloves x500",
      "Face Masks x200",
      "Sanitizer x50"
    ],
    "status": "delivered",
    "priority": "medium",
    "routePath": [
      [
        48.8735,
        2.6443
      ],
      [
        48.8739,
        2.6095
      ],
      [
        48.8671,
        2.5631
      ],
      [
        48.8616,
        2.5299
      ],
      [
        48.8537,
        2.4866
      ],
      [
        48.8506,
        2.4439
      ],
      [
        48.8405,
        2.4018
      ],
      [
        48.8348,
        2.366
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-28T08:06:00.000Z",
    "pickedUpAt": "2026-05-28T05:57:00.000Z",
    "inTransitAt": "2026-05-28T08:58:00.000Z",
    "deliveredAt": "2026-05-28T11:25:00.000Z"
  },
  {
    "id": "DEL002",
    "hospitalId": "H002",
    "hospitalName": "Hôpital Necker-Enfants Malades",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "vehicleId": "VEH02",
    "items": [
      "Syringes x300",
      "IV Cannulas x100",
      "Bandages x200"
    ],
    "status": "delivered",
    "priority": "low",
    "routePath": [
      [
        48.8797,
        2.6416
      ],
      [
        48.8655,
        2.5767
      ],
      [
        48.8672,
        2.5141
      ],
      [
        48.8599,
        2.4495
      ],
      [
        48.8516,
        2.3779
      ],
      [
        48.8506,
        2.3154
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-24T05:48:00.000Z",
    "pickedUpAt": "2026-05-24T08:22:00.000Z",
    "inTransitAt": "2026-05-24T06:00:00.000Z",
    "deliveredAt": "2026-05-24T07:15:00.000Z"
  },
  {
    "id": "DEL003",
    "hospitalId": "H003",
    "hospitalName": "Hôpital Saint-Louis",
    "driverId": "DRV003",
    "driverName": "Superman",
    "vehicleId": "VEH03",
    "items": [
      "PPE Kits x20",
      "Thermometer x10",
      "Cotton Rolls x100"
    ],
    "status": "delivered",
    "priority": "urgent",
    "routePath": [
      [
        48.8784,
        2.6451
      ],
      [
        48.8763,
        2.6103
      ],
      [
        48.8764,
        2.5665
      ],
      [
        48.8772,
        2.5309
      ],
      [
        48.8762,
        2.4923
      ],
      [
        48.8761,
        2.4504
      ],
      [
        48.8729,
        2.404
      ],
      [
        48.8781,
        2.3682
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-24T08:56:00.000Z",
    "pickedUpAt": "2026-05-24T08:37:00.000Z",
    "inTransitAt": "2026-05-24T08:25:00.000Z",
    "deliveredAt": "2026-05-24T09:22:00.000Z"
  },
  {
    "id": "DEL004",
    "hospitalId": "H004",
    "hospitalName": "Hôpital Cochin",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "vehicleId": "VEH04",
    "items": [
      "ECG Machine x1",
      "Defibrillator x1",
      "Pulse Oximeter x5"
    ],
    "status": "delivered",
    "priority": "medium",
    "routePath": [
      [
        48.8758,
        2.6487
      ],
      [
        48.867,
        2.5859
      ],
      [
        48.8642,
        2.5254
      ],
      [
        48.8484,
        2.4595
      ],
      [
        48.8435,
        2.3984
      ],
      [
        48.8378,
        2.3377
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-24T07:24:00.000Z",
    "pickedUpAt": "2026-05-24T09:16:00.000Z",
    "inTransitAt": "2026-05-24T10:39:00.000Z",
    "deliveredAt": "2026-05-24T11:35:00.000Z"
  },
  {
    "id": "DEL005",
    "hospitalId": "H005",
    "hospitalName": "Hôpital Georges-Pompidou",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "vehicleId": "VEH05",
    "items": [
      "Nebulizer x3",
      "Infusion Pump x2",
      "BP Monitor x5"
    ],
    "status": "delivered",
    "priority": "low",
    "routePath": [
      [
        48.8729,
        2.6489
      ],
      [
        48.8683,
        2.5699
      ],
      [
        48.8633,
        2.4934
      ],
      [
        48.8495,
        2.4215
      ],
      [
        48.8487,
        2.349
      ],
      [
        48.8419,
        2.2748
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-26T07:59:00.000Z",
    "pickedUpAt": "2026-05-26T06:43:00.000Z",
    "inTransitAt": "2026-05-26T10:36:00.000Z",
    "deliveredAt": "2026-05-26T12:02:00.000Z"
  },
  {
    "id": "DEL006",
    "hospitalId": "H006",
    "hospitalName": "Hôpital Beaujon",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "vehicleId": "VEH06",
    "items": [
      "Stethoscope x5",
      "Surgical Tape x100",
      "Urine Bags x50"
    ],
    "status": "delivered",
    "priority": "urgent",
    "routePath": [
      [
        48.8704,
        2.6475
      ],
      [
        48.8754,
        2.59
      ],
      [
        48.8857,
        2.5371
      ],
      [
        48.8877,
        2.4712
      ],
      [
        48.8944,
        2.4211
      ],
      [
        48.9024,
        2.3651
      ],
      [
        48.9011,
        2.3103
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-28T04:17:00.000Z",
    "pickedUpAt": "2026-05-28T08:15:00.000Z",
    "inTransitAt": "2026-05-28T06:21:00.000Z",
    "deliveredAt": "2026-05-28T12:33:00.000Z"
  },
  {
    "id": "DEL007",
    "hospitalId": "H007",
    "hospitalName": "Hôpital Henri-Mondor",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "vehicleId": "VEH07",
    "items": [
      "MRI Machine x1",
      "CT Scanner x1"
    ],
    "status": "delivered",
    "priority": "medium",
    "routePath": [
      [
        48.8702,
        2.6433
      ],
      [
        48.8574,
        2.6092
      ],
      [
        48.8496,
        2.5772
      ],
      [
        48.8355,
        2.553
      ],
      [
        48.8222,
        2.5179
      ],
      [
        48.7998,
        2.4883
      ],
      [
        48.7935,
        2.4517
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-26T08:53:00.000Z",
    "pickedUpAt": "2026-05-26T05:30:00.000Z",
    "inTransitAt": "2026-05-26T09:35:00.000Z",
    "deliveredAt": "2026-05-26T10:03:00.000Z"
  },
  {
    "id": "DEL008",
    "hospitalId": "H008",
    "hospitalName": "Hôpital Robert-Debré",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "vehicleId": "VEH08",
    "items": [
      "Face Masks x1000",
      "Gloves x2000",
      "Sanitizer x200"
    ],
    "status": "delivered",
    "priority": "low",
    "routePath": [
      [
        48.8759,
        2.6486
      ],
      [
        48.8732,
        2.593
      ],
      [
        48.8812,
        2.547
      ],
      [
        48.8797,
        2.4994
      ],
      [
        48.8732,
        2.4524
      ],
      [
        48.8756,
        2.3963
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-26T07:46:00.000Z",
    "pickedUpAt": "2026-05-26T06:17:00.000Z",
    "inTransitAt": "2026-05-26T07:37:00.000Z",
    "deliveredAt": "2026-05-26T12:24:00.000Z"
  },
  {
    "id": "DEL009",
    "hospitalId": "H009",
    "hospitalName": "Hôpital Bichat-Claude Bernard",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "vehicleId": "VEH09",
    "items": [
      "Blood Packs x20",
      "Plasma Units x10",
      "IV Cannulas x50"
    ],
    "status": "in_transit",
    "priority": "urgent",
    "routePath": [
      [
        48.8796,
        2.6441
      ],
      [
        48.8737,
        2.6046
      ],
      [
        48.8806,
        2.5509
      ],
      [
        48.8877,
        2.5116
      ],
      [
        48.8907,
        2.459
      ],
      [
        48.891,
        2.4213
      ],
      [
        48.9004,
        2.3684
      ],
      [
        48.9002,
        2.3301
      ]
    ],
    "eta": 21,
    "createdAt": "2026-05-29T05:29:00.000Z",
    "pickedUpAt": "2026-05-29T09:35:00.000Z",
    "inTransitAt": "2026-05-29T09:40:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL010",
    "hospitalId": "H010",
    "hospitalName": "Hôpital Lariboisière",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "vehicleId": "VEH01",
    "items": [
      "Oxygen Cylinders x10",
      "PPE Kits x30",
      "Bandages x500"
    ],
    "status": "in_transit",
    "priority": "medium",
    "routePath": [
      [
        48.8726,
        2.6475
      ],
      [
        48.8786,
        2.6116
      ],
      [
        48.8717,
        2.5692
      ],
      [
        48.8734,
        2.537
      ],
      [
        48.8785,
        2.4969
      ],
      [
        48.8786,
        2.4641
      ],
      [
        48.8803,
        2.419
      ],
      [
        48.8804,
        2.3887
      ],
      [
        48.8853,
        2.3511
      ]
    ],
    "eta": 22,
    "createdAt": "2026-05-29T06:45:00.000Z",
    "pickedUpAt": "2026-05-29T09:26:00.000Z",
    "inTransitAt": "2026-05-29T06:57:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL011",
    "hospitalId": "H001",
    "hospitalName": "Hôpital Pitié-Salpêtrière",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "vehicleId": "VEH02",
    "items": [
      "Surgical Gloves x500",
      "Face Masks x200",
      "Sanitizer x50"
    ],
    "status": "in_transit",
    "priority": "low",
    "routePath": [
      [
        48.8739,
        2.6486
      ],
      [
        48.8703,
        2.6026
      ],
      [
        48.8635,
        2.568
      ],
      [
        48.857,
        2.5203
      ],
      [
        48.8493,
        2.486
      ],
      [
        48.8444,
        2.4498
      ],
      [
        48.8417,
        2.4043
      ],
      [
        48.8415,
        2.3643
      ]
    ],
    "eta": 17,
    "createdAt": "2026-05-29T07:47:00.000Z",
    "pickedUpAt": "2026-05-29T06:17:00.000Z",
    "inTransitAt": "2026-05-29T09:09:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL012",
    "hospitalId": "H002",
    "hospitalName": "Hôpital Necker-Enfants Malades",
    "driverId": "DRV003",
    "driverName": "Superman",
    "vehicleId": "VEH03",
    "items": [
      "Syringes x300",
      "IV Cannulas x100",
      "Bandages x200"
    ],
    "status": "in_transit",
    "priority": "urgent",
    "routePath": [
      [
        48.8735,
        2.6459
      ],
      [
        48.8677,
        2.6069
      ],
      [
        48.8683,
        2.5614
      ],
      [
        48.8633,
        2.5245
      ],
      [
        48.8637,
        2.477
      ],
      [
        48.8601,
        2.4353
      ],
      [
        48.8484,
        2.3951
      ],
      [
        48.8469,
        2.354
      ],
      [
        48.8417,
        2.3136
      ]
    ],
    "eta": 66,
    "createdAt": "2026-05-29T05:34:00.000Z",
    "pickedUpAt": "2026-05-29T07:26:00.000Z",
    "inTransitAt": "2026-05-29T10:05:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL013",
    "hospitalId": "H003",
    "hospitalName": "Hôpital Saint-Louis",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "vehicleId": "VEH04",
    "items": [
      "PPE Kits x20",
      "Thermometer x10",
      "Cotton Rolls x100"
    ],
    "status": "in_transit",
    "priority": "medium",
    "routePath": [
      [
        48.871,
        2.6484
      ],
      [
        48.8791,
        2.6042
      ],
      [
        48.874,
        2.5625
      ],
      [
        48.8755,
        2.5244
      ],
      [
        48.8758,
        2.4837
      ],
      [
        48.8719,
        2.4468
      ],
      [
        48.8741,
        2.4055
      ],
      [
        48.8698,
        2.3659
      ]
    ],
    "eta": 59,
    "createdAt": "2026-05-29T04:42:00.000Z",
    "pickedUpAt": "2026-05-29T09:59:00.000Z",
    "inTransitAt": "2026-05-29T09:17:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL014",
    "hospitalId": "H004",
    "hospitalName": "Hôpital Cochin",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "vehicleId": "VEH05",
    "items": [
      "ECG Machine x1",
      "Defibrillator x1",
      "Pulse Oximeter x5"
    ],
    "status": "in_transit",
    "priority": "low",
    "routePath": [
      [
        48.8715,
        2.6431
      ],
      [
        48.873,
        2.6089
      ],
      [
        48.8648,
        2.5645
      ],
      [
        48.8653,
        2.5265
      ],
      [
        48.8538,
        2.4918
      ],
      [
        48.8526,
        2.4553
      ],
      [
        48.849,
        2.4113
      ],
      [
        48.845,
        2.3747
      ],
      [
        48.8348,
        2.3405
      ]
    ],
    "eta": 67,
    "createdAt": "2026-05-29T05:43:00.000Z",
    "pickedUpAt": "2026-05-29T09:25:00.000Z",
    "inTransitAt": "2026-05-29T10:01:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL015",
    "hospitalId": "H005",
    "hospitalName": "Hôpital Georges-Pompidou",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "vehicleId": "VEH06",
    "items": [
      "Nebulizer x3",
      "Infusion Pump x2",
      "BP Monitor x5"
    ],
    "status": "picked_up",
    "priority": "urgent",
    "routePath": [
      [
        48.8773,
        2.6472
      ],
      [
        48.8713,
        2.5827
      ],
      [
        48.8675,
        2.5257
      ],
      [
        48.8611,
        2.4582
      ],
      [
        48.847,
        2.3938
      ],
      [
        48.846,
        2.3326
      ],
      [
        48.8343,
        2.2711
      ]
    ],
    "eta": 46,
    "createdAt": "2026-05-29T04:04:00.000Z",
    "pickedUpAt": "2026-05-29T08:32:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL016",
    "hospitalId": "H006",
    "hospitalName": "Hôpital Beaujon",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "vehicleId": "VEH07",
    "items": [
      "Stethoscope x5",
      "Surgical Tape x100",
      "Urine Bags x50"
    ],
    "status": "picked_up",
    "priority": "medium",
    "routePath": [
      [
        48.8749,
        2.6463
      ],
      [
        48.8828,
        2.6016
      ],
      [
        48.8797,
        2.5617
      ],
      [
        48.8816,
        2.5133
      ],
      [
        48.8905,
        2.4779
      ],
      [
        48.8884,
        2.4297
      ],
      [
        48.8934,
        2.3923
      ],
      [
        48.9029,
        2.3479
      ],
      [
        48.9085,
        2.3039
      ]
    ],
    "eta": 54,
    "createdAt": "2026-05-29T06:40:00.000Z",
    "pickedUpAt": "2026-05-29T05:12:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL017",
    "hospitalId": "H007",
    "hospitalName": "Hôpital Henri-Mondor",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "vehicleId": "VEH08",
    "items": [
      "MRI Machine x1",
      "CT Scanner x1"
    ],
    "status": "picked_up",
    "priority": "low",
    "routePath": [
      [
        48.8791,
        2.6454
      ],
      [
        48.8672,
        2.6178
      ],
      [
        48.849,
        2.5848
      ],
      [
        48.8409,
        2.5601
      ],
      [
        48.8295,
        2.5387
      ],
      [
        48.8173,
        2.5052
      ],
      [
        48.8002,
        2.4765
      ],
      [
        48.7928,
        2.4548
      ]
    ],
    "eta": 68,
    "createdAt": "2026-05-29T08:53:00.000Z",
    "pickedUpAt": "2026-05-29T06:13:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL018",
    "hospitalId": "H008",
    "hospitalName": "Hôpital Robert-Debré",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "vehicleId": "VEH09",
    "items": [
      "Face Masks x1000",
      "Gloves x2000",
      "Sanitizer x200"
    ],
    "status": "picked_up",
    "priority": "urgent",
    "routePath": [
      [
        48.8741,
        2.6464
      ],
      [
        48.8794,
        2.6068
      ],
      [
        48.878,
        2.5719
      ],
      [
        48.8734,
        2.5414
      ],
      [
        48.8794,
        2.504
      ],
      [
        48.8755,
        2.4699
      ],
      [
        48.8764,
        2.4364
      ],
      [
        48.8818,
        2.3977
      ]
    ],
    "eta": 32,
    "createdAt": "2026-05-29T08:22:00.000Z",
    "pickedUpAt": "2026-05-29T07:54:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL019",
    "hospitalId": "H009",
    "hospitalName": "Hôpital Bichat-Claude Bernard",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "vehicleId": "VEH01",
    "items": [
      "Blood Packs x20",
      "Plasma Units x10",
      "IV Cannulas x50"
    ],
    "status": "picked_up",
    "priority": "medium",
    "routePath": [
      [
        48.8741,
        2.6458
      ],
      [
        48.8825,
        2.6094
      ],
      [
        48.8823,
        2.5685
      ],
      [
        48.8885,
        2.5237
      ],
      [
        48.8824,
        2.4901
      ],
      [
        48.8856,
        2.4458
      ],
      [
        48.8886,
        2.4095
      ],
      [
        48.8934,
        2.3708
      ],
      [
        48.8942,
        2.3264
      ]
    ],
    "eta": 65,
    "createdAt": "2026-05-29T08:54:00.000Z",
    "pickedUpAt": "2026-05-29T07:34:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL020",
    "hospitalId": "H010",
    "hospitalName": "Hôpital Lariboisière",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "vehicleId": "VEH02",
    "items": [
      "Oxygen Cylinders x10",
      "PPE Kits x30",
      "Bandages x500"
    ],
    "status": "picked_up",
    "priority": "low",
    "routePath": [
      [
        48.8784,
        2.6497
      ],
      [
        48.8801,
        2.6104
      ],
      [
        48.8729,
        2.571
      ],
      [
        48.8779,
        2.5303
      ],
      [
        48.8752,
        2.4935
      ],
      [
        48.8754,
        2.4634
      ],
      [
        48.8773,
        2.4235
      ],
      [
        48.8816,
        2.3882
      ],
      [
        48.8791,
        2.3457
      ]
    ],
    "eta": 30,
    "createdAt": "2026-05-29T05:38:00.000Z",
    "pickedUpAt": "2026-05-29T09:19:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL021",
    "hospitalId": "H001",
    "hospitalName": "Hôpital Pitié-Salpêtrière",
    "driverId": "DRV003",
    "driverName": "Superman",
    "vehicleId": "VEH03",
    "items": [
      "Surgical Gloves x500",
      "Face Masks x200",
      "Sanitizer x50"
    ],
    "status": "assigned",
    "priority": "urgent",
    "routePath": [
      [
        48.8753,
        2.645
      ],
      [
        48.8715,
        2.6072
      ],
      [
        48.8685,
        2.5801
      ],
      [
        48.8567,
        2.544
      ],
      [
        48.8577,
        2.5015
      ],
      [
        48.8559,
        2.4664
      ],
      [
        48.8512,
        2.4363
      ],
      [
        48.8402,
        2.4029
      ],
      [
        48.8368,
        2.364
      ]
    ],
    "eta": 35,
    "createdAt": "2026-05-29T05:59:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL022",
    "hospitalId": "H002",
    "hospitalName": "Hôpital Necker-Enfants Malades",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "vehicleId": "VEH04",
    "items": [
      "Syringes x300",
      "IV Cannulas x100",
      "Bandages x200"
    ],
    "status": "assigned",
    "priority": "medium",
    "routePath": [
      [
        48.8787,
        2.6432
      ],
      [
        48.8676,
        2.5898
      ],
      [
        48.8655,
        2.5304
      ],
      [
        48.8632,
        2.4799
      ],
      [
        48.8571,
        2.4225
      ],
      [
        48.8508,
        2.3711
      ],
      [
        48.8488,
        2.3179
      ]
    ],
    "eta": 37,
    "createdAt": "2026-05-29T08:39:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL023",
    "hospitalId": "H003",
    "hospitalName": "Hôpital Saint-Louis",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "vehicleId": "VEH05",
    "items": [
      "PPE Kits x20",
      "Thermometer x10",
      "Cotton Rolls x100"
    ],
    "status": "assigned",
    "priority": "low",
    "routePath": [
      [
        48.8733,
        2.6402
      ],
      [
        48.8732,
        2.5926
      ],
      [
        48.8779,
        2.5337
      ],
      [
        48.8773,
        2.4754
      ],
      [
        48.8697,
        2.4207
      ],
      [
        48.8748,
        2.3725
      ]
    ],
    "eta": 29,
    "createdAt": "2026-05-29T06:42:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL024",
    "hospitalId": "H004",
    "hospitalName": "Hôpital Cochin",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "vehicleId": "VEH06",
    "items": [
      "ECG Machine x1",
      "Defibrillator x1",
      "Pulse Oximeter x5"
    ],
    "status": "assigned",
    "priority": "urgent",
    "routePath": [
      [
        48.8762,
        2.6465
      ],
      [
        48.8685,
        2.6016
      ],
      [
        48.8684,
        2.5621
      ],
      [
        48.8605,
        2.5158
      ],
      [
        48.8553,
        2.4664
      ],
      [
        48.8498,
        2.4248
      ],
      [
        48.8428,
        2.384
      ],
      [
        48.8409,
        2.3376
      ]
    ],
    "eta": 19,
    "createdAt": "2026-05-29T04:41:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL025",
    "hospitalId": "H005",
    "hospitalName": "Hôpital Georges-Pompidou",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "vehicleId": "VEH07",
    "items": [
      "Nebulizer x3",
      "Infusion Pump x2",
      "BP Monitor x5"
    ],
    "status": "assigned",
    "priority": "medium",
    "routePath": [
      [
        48.8749,
        2.6411
      ],
      [
        48.867,
        2.5939
      ],
      [
        48.8606,
        2.535
      ],
      [
        48.8582,
        2.4866
      ],
      [
        48.8529,
        2.4359
      ],
      [
        48.8489,
        2.3785
      ],
      [
        48.8462,
        2.3284
      ],
      [
        48.8418,
        2.2756
      ]
    ],
    "eta": 62,
    "createdAt": "2026-05-29T04:48:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL026",
    "hospitalId": "H006",
    "hospitalName": "Hôpital Beaujon",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "vehicleId": "VEH08",
    "items": [
      "Stethoscope x5",
      "Surgical Tape x100",
      "Urine Bags x50"
    ],
    "status": "in_warehouse",
    "priority": "low",
    "routePath": [
      [
        48.8709,
        2.6452
      ],
      [
        48.8792,
        2.5989
      ],
      [
        48.8864,
        2.5646
      ],
      [
        48.8892,
        2.5163
      ],
      [
        48.8878,
        2.4707
      ],
      [
        48.8972,
        2.4341
      ],
      [
        48.898,
        2.3886
      ],
      [
        48.9012,
        2.3512
      ],
      [
        48.9012,
        2.3097
      ]
    ],
    "eta": 9,
    "createdAt": "2026-05-29T07:30:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL027",
    "hospitalId": "H007",
    "hospitalName": "Hôpital Henri-Mondor",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "vehicleId": "VEH09",
    "items": [
      "MRI Machine x1",
      "CT Scanner x1"
    ],
    "status": "in_warehouse",
    "priority": "urgent",
    "routePath": [
      [
        48.8756,
        2.6405
      ],
      [
        48.8655,
        2.6141
      ],
      [
        48.847,
        2.5799
      ],
      [
        48.8349,
        2.5528
      ],
      [
        48.8193,
        2.517
      ],
      [
        48.8062,
        2.4842
      ],
      [
        48.7913,
        2.4525
      ]
    ],
    "eta": 14,
    "createdAt": "2026-05-29T05:30:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL028",
    "hospitalId": "H008",
    "hospitalName": "Hôpital Robert-Debré",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "vehicleId": "VEH01",
    "items": [
      "Face Masks x1000",
      "Gloves x2000",
      "Sanitizer x200"
    ],
    "status": "in_warehouse",
    "priority": "medium",
    "routePath": [
      [
        48.876,
        2.6408
      ],
      [
        48.8728,
        2.6083
      ],
      [
        48.8782,
        2.5653
      ],
      [
        48.8781,
        2.5229
      ],
      [
        48.8748,
        2.4842
      ],
      [
        48.8763,
        2.4462
      ],
      [
        48.8783,
        2.4018
      ]
    ],
    "eta": 11,
    "createdAt": "2026-05-29T05:54:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL029",
    "hospitalId": "H009",
    "hospitalName": "Hôpital Bichat-Claude Bernard",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "vehicleId": "VEH02",
    "items": [
      "Blood Packs x20",
      "Plasma Units x10",
      "IV Cannulas x50"
    ],
    "status": "in_warehouse",
    "priority": "low",
    "routePath": [
      [
        48.8782,
        2.6492
      ],
      [
        48.8786,
        2.5781
      ],
      [
        48.8803,
        2.5231
      ],
      [
        48.8936,
        2.4509
      ],
      [
        48.8979,
        2.3917
      ],
      [
        48.8997,
        2.3298
      ]
    ],
    "eta": 24,
    "createdAt": "2026-05-29T05:54:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL030",
    "hospitalId": "H010",
    "hospitalName": "Hôpital Lariboisière",
    "driverId": "DRV003",
    "driverName": "Superman",
    "vehicleId": "VEH03",
    "items": [
      "Oxygen Cylinders x10",
      "PPE Kits x30",
      "Bandages x500"
    ],
    "status": "in_warehouse",
    "priority": "urgent",
    "routePath": [
      [
        48.875,
        2.6428
      ],
      [
        48.8758,
        2.5934
      ],
      [
        48.875,
        2.545
      ],
      [
        48.8812,
        2.4984
      ],
      [
        48.8811,
        2.4531
      ],
      [
        48.8839,
        2.4013
      ],
      [
        48.8822,
        2.352
      ]
    ],
    "eta": 81,
    "createdAt": "2026-05-29T05:55:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  }
];

export const requests = [
  {
    "id": "REQ001",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "type": "delivery_request",
    "message": "Requesting to take DEL026 — closest to Sunrise Health Hub",
    "status": "pending",
    "createdAt": "2026-05-29T07:50:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ002",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "type": "break_request",
    "message": "Requesting 30-min break — fatigue after 6 consecutive deliveries",
    "status": "approved",
    "createdAt": "2026-05-29T06:30:00.000Z",
    "resolvedAt": "2026-05-29T06:35:00.000Z"
  },
  {
    "id": "REQ003",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "type": "vehicle_change",
    "message": "VEH06 AC malfunction — requesting swap to VEH07",
    "status": "pending",
    "createdAt": "2026-05-29T07:15:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ004",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "type": "overtime_request",
    "message": "Willing to extend shift 2 hours for pending urgent deliveries",
    "status": "pending",
    "createdAt": "2026-05-29T08:39:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ005",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "type": "route_change",
    "message": "Road blocked on D934 — requesting alternate route via A4",
    "status": "approved",
    "createdAt": "2026-05-29T05:45:00.000Z",
    "resolvedAt": "2026-05-29T05:50:00.000Z"
  },
  {
    "id": "REQ006",
    "driverId": "DRV003",
    "driverName": "Superman",
    "type": "delivery_request",
    "message": "Can handle DEL030 — already near NovaMed area",
    "status": "pending",
    "createdAt": "2026-05-29T08:20:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ007",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "type": "break_request",
    "message": "Need 15-min break for vehicle refuel",
    "status": "approved",
    "createdAt": "2026-05-29T09:26:00.000Z",
    "resolvedAt": "2026-05-29T09:05:00.000Z"
  },
  {
    "id": "REQ008",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "type": "vehicle_change",
    "message": "VEH04 battery low — need swap to VEH09",
    "status": "rejected",
    "createdAt": "2026-05-28T12:33:00.000Z",
    "resolvedAt": "2026-05-28T12:10:00.000Z"
  },
  {
    "id": "REQ009",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "type": "overtime_request",
    "message": "Available for evening emergency shift if needed",
    "status": "pending",
    "createdAt": "2026-05-29T11:30:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ010",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "type": "route_change",
    "message": "Traffic jam on N34 — requesting reroute through Lagny",
    "status": "approved",
    "createdAt": "2026-05-29T06:15:00.000Z",
    "resolvedAt": "2026-05-29T06:18:00.000Z"
  }
];

export const notifications = [
  {
    "id": "N001",
    "userId": "U001",
    "message": "New delivery request from Son Goku",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-29T07:50:00.000Z"
  },
  {
    "id": "N002",
    "userId": "U001",
    "message": "Diddy requests vehicle change — VEH06 AC issue",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-29T07:15:00.000Z"
  },
  {
    "id": "N003",
    "userId": "U001",
    "message": "Anirudh requests overtime extension",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-29T08:59:00.000Z"
  },
  {
    "id": "N004",
    "userId": "U001",
    "message": "DEL001 delivered to CityCare Hospital",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-28T05:45:00.000Z"
  },
  {
    "id": "N005",
    "userId": "U001",
    "message": "DEL003 delivered to Apollo Medical Center",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-28T07:20:00.000Z"
  },
  {
    "id": "N006",
    "userId": "U001",
    "message": "System backup completed — 245KB synced",
    "type": "system",
    "read": true,
    "createdAt": "2026-05-29T04:37:00.000Z"
  },
  {
    "id": "N007",
    "userId": "U001",
    "message": "Superman requests to take DEL030",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-29T08:20:00.000Z"
  },
  {
    "id": "N008",
    "userId": "U001",
    "message": "Homelander offers evening emergency shift",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-29T11:30:00.000Z"
  },
  {
    "id": "N009",
    "userId": "U001",
    "message": "3 items below restock level — check inventory",
    "type": "system",
    "read": false,
    "createdAt": "2026-05-29T05:34:00.000Z"
  },
  {
    "id": "N010",
    "userId": "U001",
    "message": "VEH08 scheduled for maintenance today",
    "type": "system",
    "read": true,
    "createdAt": "2026-05-29T04:30:00.000Z"
  },
  {
    "id": "N011",
    "userId": "U002",
    "message": "You have been assigned DEL009 to CityCare Hospital",
    "type": "assignment",
    "read": true,
    "createdAt": "2026-05-29T05:49:00.000Z"
  },
  {
    "id": "N012",
    "userId": "U002",
    "message": "DEL001 delivery confirmed — great job!",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-28T05:45:00.000Z"
  },
  {
    "id": "N013",
    "userId": "U003",
    "message": "You have been assigned DEL010 to MedicoPlus Clinic",
    "type": "assignment",
    "read": false,
    "createdAt": "2026-05-29T05:30:00.000Z"
  },
  {
    "id": "N014",
    "userId": "U004",
    "message": "You have been assigned DEL011 to Apollo Medical",
    "type": "assignment",
    "read": true,
    "createdAt": "2026-05-29T06:44:00.000Z"
  },
  {
    "id": "N015",
    "userId": "U005",
    "message": "Your delivery request has been approved",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-29T06:18:00.000Z"
  },
  {
    "id": "N016",
    "userId": "U006",
    "message": "Your break request has been approved — 30min",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-29T06:35:00.000Z"
  },
  {
    "id": "N017",
    "userId": "U007",
    "message": "Vehicle change request rejected — VEH09 unavailable",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-28T12:10:00.000Z"
  },
  {
    "id": "N018",
    "userId": "U008",
    "message": "Route change approved — use A4 alternate",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-29T05:50:00.000Z"
  },
  {
    "id": "N019",
    "userId": "U009",
    "message": "Your break request approved — 15min refuel",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-29T09:05:00.000Z"
  },
  {
    "id": "N020",
    "userId": "U010",
    "message": "Vehicle swap rejected — charge VEH04 at next stop",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-28T12:10:00.000Z"
  },
  {
    "id": "N021",
    "userId": "U011",
    "message": "Your order DEL001 has been delivered",
    "type": "delivery",
    "read": false,
    "createdAt": "2026-05-28T05:45:00.000Z"
  },
  {
    "id": "N022",
    "userId": "U011",
    "message": "New delivery DEL009 assigned — Driver: Anirudh, ETA 35min",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-29T05:05:00.000Z"
  },
  {
    "id": "N023",
    "userId": "U012",
    "message": "Delivery DEL010 in transit — ETA 22min",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-29T07:49:00.000Z"
  },
  {
    "id": "N024",
    "userId": "U013",
    "message": "Your order DEL003 has been delivered",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-28T07:20:00.000Z"
  },
  {
    "id": "N025",
    "userId": "U013",
    "message": "New delivery DEL011 assigned — Driver: Superman",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-29T06:05:00.000Z"
  },
  {
    "id": "N026",
    "userId": "U014",
    "message": "Delivery DEL012 picked up from warehouse",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-29T06:30:00.000Z"
  },
  {
    "id": "N027",
    "userId": "U015",
    "message": "Delivery DEL013 near your location — prepare receiving",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-29T08:45:00.000Z"
  },
  {
    "id": "N028",
    "userId": "U011",
    "message": "Delivery DEL009 is near your facility — ETA 5min",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-29T08:50:00.000Z"
  },
  {
    "id": "N029",
    "userId": "U012",
    "message": "Your order DEL002 has been delivered",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-27T08:15:00.000Z"
  },
  {
    "id": "N030",
    "userId": "U014",
    "message": "Delivery DEL004 completed — signed by M. Renard",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-26T09:30:00.000Z"
  }
];

export const logs = [
  {
    "id": "L001",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "ASSIGNED",
    "deliveryId": "DEL001",
    "timestamp": "2026-05-27T07:58:00.000Z",
    "details": "Assigned DEL001 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L002",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "PICKED_UP",
    "deliveryId": "DEL002",
    "timestamp": "2026-05-29T10:58:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L003",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "DISPATCHED",
    "deliveryId": "DEL003",
    "timestamp": "2026-05-27T05:26:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L004",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL004",
    "timestamp": "2026-05-29T10:15:00.000Z",
    "details": "Passing checkpoint — ETA 40min"
  },
  {
    "id": "L005",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL005",
    "timestamp": "2026-05-28T04:36:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L006",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "DELIVERED",
    "deliveryId": "DEL006",
    "timestamp": "2026-05-27T06:40:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L007",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-26T10:18:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L008",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-28T11:41:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L009",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-26T11:35:00.000Z",
    "details": "Shift completed — 7 deliveries today"
  },
  {
    "id": "L010",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-29T14:33:00.000Z",
    "details": "Clocked in — Vehicle VEH01 checked"
  },
  {
    "id": "L011",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "ASSIGNED",
    "deliveryId": "DEL011",
    "timestamp": "2026-05-28T11:54:00.000Z",
    "details": "Assigned DEL011 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L012",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "PICKED_UP",
    "deliveryId": "DEL012",
    "timestamp": "2026-05-29T12:28:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L013",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "DISPATCHED",
    "deliveryId": "DEL013",
    "timestamp": "2026-05-26T04:43:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L014",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL014",
    "timestamp": "2026-05-29T09:04:00.000Z",
    "details": "Passing checkpoint — ETA 33min"
  },
  {
    "id": "L015",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL015",
    "timestamp": "2026-05-29T12:36:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L016",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "DELIVERED",
    "deliveryId": "DEL016",
    "timestamp": "2026-05-28T05:27:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L017",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-26T10:26:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L018",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-27T05:20:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L019",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-27T07:48:00.000Z",
    "details": "Shift completed — 8 deliveries today"
  },
  {
    "id": "L020",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-29T10:55:00.000Z",
    "details": "Clocked in — Vehicle VEH02 checked"
  },
  {
    "id": "L021",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "ASSIGNED",
    "deliveryId": "DEL021",
    "timestamp": "2026-05-29T06:45:00.000Z",
    "details": "Assigned DEL021 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L022",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "PICKED_UP",
    "deliveryId": "DEL022",
    "timestamp": "2026-05-28T06:34:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L023",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "DISPATCHED",
    "deliveryId": "DEL023",
    "timestamp": "2026-05-28T07:42:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L024",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL024",
    "timestamp": "2026-05-26T15:51:00.000Z",
    "details": "Passing checkpoint — ETA 15min"
  },
  {
    "id": "L025",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL025",
    "timestamp": "2026-05-27T15:32:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L026",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "DELIVERED",
    "deliveryId": "DEL026",
    "timestamp": "2026-05-26T05:30:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L027",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-28T08:22:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L028",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-26T14:24:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L029",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-26T06:18:00.000Z",
    "details": "Shift completed — 6 deliveries today"
  },
  {
    "id": "L030",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-27T11:19:00.000Z",
    "details": "Clocked in — Vehicle VEH03 checked"
  },
  {
    "id": "L031",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "ASSIGNED",
    "deliveryId": "DEL001",
    "timestamp": "2026-05-26T09:55:00.000Z",
    "details": "Assigned DEL001 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L032",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "PICKED_UP",
    "deliveryId": "DEL002",
    "timestamp": "2026-05-28T08:16:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L033",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "DISPATCHED",
    "deliveryId": "DEL003",
    "timestamp": "2026-05-27T11:52:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L034",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL004",
    "timestamp": "2026-05-26T04:51:00.000Z",
    "details": "Passing checkpoint — ETA 11min"
  },
  {
    "id": "L035",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL005",
    "timestamp": "2026-05-26T07:51:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L036",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "DELIVERED",
    "deliveryId": "DEL006",
    "timestamp": "2026-05-26T09:29:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L037",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-28T15:03:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L038",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-26T11:35:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L039",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-29T12:29:00.000Z",
    "details": "Shift completed — 7 deliveries today"
  },
  {
    "id": "L040",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-28T13:04:00.000Z",
    "details": "Clocked in — Vehicle VEH04 checked"
  },
  {
    "id": "L041",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "ASSIGNED",
    "deliveryId": "DEL011",
    "timestamp": "2026-05-29T10:49:00.000Z",
    "details": "Assigned DEL011 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L042",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "PICKED_UP",
    "deliveryId": "DEL012",
    "timestamp": "2026-05-29T09:42:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L043",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "DISPATCHED",
    "deliveryId": "DEL013",
    "timestamp": "2026-05-28T07:06:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L044",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL014",
    "timestamp": "2026-05-26T06:06:00.000Z",
    "details": "Passing checkpoint — ETA 35min"
  },
  {
    "id": "L045",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL015",
    "timestamp": "2026-05-27T10:36:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L046",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "DELIVERED",
    "deliveryId": "DEL016",
    "timestamp": "2026-05-28T14:18:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L047",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-26T11:26:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L048",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-29T04:04:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L049",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-29T15:26:00.000Z",
    "details": "Shift completed — 4 deliveries today"
  },
  {
    "id": "L050",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-27T12:11:00.000Z",
    "details": "Clocked in — Vehicle VEH05 checked"
  }
];

export let lastBackup = {
  "status": "synced",
  "timestamp": "2026-05-29T04:58:00.000Z",
  "id": "BKP-20260528060000",
  "sizeKb": 245,
  "records": {
    "users": 15,
    "deliveries": 30,
    "logs": 50,
    "inventory": 20
  }
};
