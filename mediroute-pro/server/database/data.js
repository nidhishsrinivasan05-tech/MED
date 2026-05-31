/**
 * MediRoute Pro — Production Database (Auto-Generated)
 * 2026-05-30T16:42:19.970Z
 * 16 users | 10 drivers | 12 vehicles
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
    "username": "woman",
    "role": "driver",
    "name": "Woman",
    "driverId": "DRV010",
    "avatar": "👩"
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
    "specialAbility": "Gooner",
    "vehicleId": "VEH01",
    "lat": 48.9021,
    "lon": 2.6124,
    "shiftStart": "06:00",
    "shiftEnd": "14:30",
    "rating": 4.8,
    "totalDeliveries": 247,
    "todayDeliveries": 3,
    "hoursWorked": 7.7,
    "avatar": "🚗"
  },
  {
    "id": "DRV002",
    "name": "Homelander",
    "status": "active",
    "specialAbility": "Milk",
    "vehicleId": "VEH02",
    "lat": 48.8668,
    "lon": 2.5766,
    "shiftStart": "06:30",
    "shiftEnd": "15:00",
    "rating": 4.9,
    "totalDeliveries": 312,
    "todayDeliveries": 2,
    "hoursWorked": 5.3,
    "avatar": "⚡"
  },
  {
    "id": "DRV003",
    "name": "Superman",
    "status": "active",
    "specialAbility": "God of Hope",
    "vehicleId": "VEH03",
    "lat": 48.8306,
    "lon": 2.7779,
    "shiftStart": "07:00",
    "shiftEnd": "15:30",
    "rating": 5,
    "totalDeliveries": 389,
    "todayDeliveries": 3,
    "hoursWorked": 7.5,
    "avatar": "🦸"
  },
  {
    "id": "DRV004",
    "name": "Son Goku",
    "status": "delivering",
    "specialAbility": "Powerful Driver",
    "vehicleId": "VEH04",
    "lat": 48.9064,
    "lon": 2.7675,
    "shiftStart": "07:00",
    "shiftEnd": "16:00",
    "rating": 4.7,
    "totalDeliveries": 198,
    "todayDeliveries": 3,
    "hoursWorked": 5.5,
    "avatar": "🐉"
  },
  {
    "id": "DRV005",
    "name": "Epstein",
    "status": "fired",
    "specialAbility": "Kid Specialist",
    "vehicleId": "VEH05",
    "lat": 48.9047,
    "lon": 2.6332,
    "shiftStart": "07:30",
    "shiftEnd": "16:00",
    "rating": 4.5,
    "totalDeliveries": 156,
    "todayDeliveries": 4,
    "hoursWorked": 7.8,
    "avatar": "🏎️"
  },
  {
    "id": "DRV006",
    "name": "Diddy",
    "status": "on_break",
    "specialAbility": "Baby Oil",
    "vehicleId": "VEH06",
    "lat": 48.8278,
    "lon": 2.7635,
    "shiftStart": "08:00",
    "shiftEnd": "16:30",
    "rating": 4.6,
    "totalDeliveries": 134,
    "todayDeliveries": 3,
    "hoursWorked": 7.1,
    "avatar": "🎵"
  },
  {
    "id": "DRV007",
    "name": "Vegeta",
    "status": "active",
    "specialAbility": "Angry Issue",
    "vehicleId": "VEH07",
    "lat": 48.8784,
    "lon": 2.6004,
    "shiftStart": "06:00",
    "shiftEnd": "14:00",
    "rating": 4.9,
    "totalDeliveries": 298,
    "todayDeliveries": 3,
    "hoursWorked": 9,
    "avatar": "💪"
  },
  {
    "id": "DRV008",
    "name": "Tom Cruise",
    "status": "delivering",
    "specialAbility": "Stunt Driver",
    "vehicleId": "VEH08",
    "lat": 48.9131,
    "lon": 2.7231,
    "shiftStart": "06:30",
    "shiftEnd": "15:00",
    "rating": 4.7,
    "totalDeliveries": 221,
    "todayDeliveries": 3,
    "hoursWorked": 5.1,
    "avatar": "🎬"
  },
  {
    "id": "DRV009",
    "name": "Vin Diesel",
    "status": "active",
    "specialAbility": "Family Driver",
    "vehicleId": "VEH09",
    "lat": 48.8354,
    "lon": 2.5709,
    "shiftStart": "07:00",
    "shiftEnd": "15:30",
    "rating": 4.8,
    "totalDeliveries": 267,
    "todayDeliveries": 4,
    "hoursWorked": 6.4,
    "avatar": "🏁"
  },
  {
    "id": "DRV010",
    "name": "Woman",
    "status": "active",
    "specialAbility": "Bad Driver",
    "vehicleId": "VEH10",
    "lat": 48.8389,
    "lon": 2.6813,
    "shiftStart": "08:00",
    "shiftEnd": "14:00",
    "rating": 1,
    "totalDeliveries": 12,
    "todayDeliveries": 4,
    "hoursWorked": 8.5,
    "avatar": "👩"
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
        48.8715,
        2.6405
      ],
      [
        48.865,
        2.5878
      ],
      [
        48.8596,
        2.529
      ],
      [
        48.8519,
        2.4798
      ],
      [
        48.8447,
        2.4213
      ],
      [
        48.8337,
        2.3699
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-25T06:31:00.000Z",
    "pickedUpAt": "2026-05-25T06:24:00.000Z",
    "inTransitAt": "2026-05-25T09:31:00.000Z",
    "deliveredAt": "2026-05-25T08:40:00.000Z"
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
        48.8739,
        2.6435
      ],
      [
        48.8694,
        2.5922
      ],
      [
        48.8636,
        2.5379
      ],
      [
        48.8591,
        2.4836
      ],
      [
        48.8541,
        2.4249
      ],
      [
        48.8532,
        2.3675
      ],
      [
        48.849,
        2.3135
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-29T04:46:00.000Z",
    "pickedUpAt": "2026-05-29T05:32:00.000Z",
    "inTransitAt": "2026-05-29T09:01:00.000Z",
    "deliveredAt": "2026-05-29T09:38:00.000Z"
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
        48.8718,
        2.6446
      ],
      [
        48.8696,
        2.606
      ],
      [
        48.8779,
        2.5633
      ],
      [
        48.8743,
        2.5302
      ],
      [
        48.871,
        2.4868
      ],
      [
        48.877,
        2.4526
      ],
      [
        48.8715,
        2.4083
      ],
      [
        48.8717,
        2.3675
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-29T05:13:00.000Z",
    "pickedUpAt": "2026-05-29T09:12:00.000Z",
    "inTransitAt": "2026-05-29T07:26:00.000Z",
    "deliveredAt": "2026-05-29T11:46:00.000Z"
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
        48.8789,
        2.6473
      ],
      [
        48.8706,
        2.5875
      ],
      [
        48.8643,
        2.5185
      ],
      [
        48.8498,
        2.4644
      ],
      [
        48.8426,
        2.4007
      ],
      [
        48.832,
        2.3403
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-26T06:02:00.000Z",
    "pickedUpAt": "2026-05-26T07:19:00.000Z",
    "inTransitAt": "2026-05-26T09:13:00.000Z",
    "deliveredAt": "2026-05-26T12:05:00.000Z"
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
        48.8728,
        2.65
      ],
      [
        48.8701,
        2.5811
      ],
      [
        48.8579,
        2.5222
      ],
      [
        48.8597,
        2.4639
      ],
      [
        48.8534,
        2.3991
      ],
      [
        48.8411,
        2.3399
      ],
      [
        48.844,
        2.2769
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-25T06:21:00.000Z",
    "pickedUpAt": "2026-05-25T09:27:00.000Z",
    "inTransitAt": "2026-05-25T09:43:00.000Z",
    "deliveredAt": "2026-05-25T08:31:00.000Z"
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
        48.8749,
        2.644
      ],
      [
        48.878,
        2.6015
      ],
      [
        48.8863,
        2.5457
      ],
      [
        48.8831,
        2.4993
      ],
      [
        48.8915,
        2.4536
      ],
      [
        48.8978,
        2.4038
      ],
      [
        48.895,
        2.356
      ],
      [
        48.9085,
        2.3084
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-27T06:15:00.000Z",
    "pickedUpAt": "2026-05-27T06:18:00.000Z",
    "inTransitAt": "2026-05-27T08:48:00.000Z",
    "deliveredAt": "2026-05-27T08:32:00.000Z"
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
        48.8777,
        2.6481
      ],
      [
        48.8648,
        2.6235
      ],
      [
        48.8529,
        2.5972
      ],
      [
        48.8432,
        2.573
      ],
      [
        48.8332,
        2.5451
      ],
      [
        48.8256,
        2.5262
      ],
      [
        48.8063,
        2.4993
      ],
      [
        48.7963,
        2.4728
      ],
      [
        48.7908,
        2.4538
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-27T07:41:00.000Z",
    "pickedUpAt": "2026-05-27T08:57:00.000Z",
    "inTransitAt": "2026-05-27T06:45:00.000Z",
    "deliveredAt": "2026-05-27T08:23:00.000Z"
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
        48.8758,
        2.6487
      ],
      [
        48.8792,
        2.6122
      ],
      [
        48.8722,
        2.5792
      ],
      [
        48.8804,
        2.5446
      ],
      [
        48.8776,
        2.5096
      ],
      [
        48.8794,
        2.4705
      ],
      [
        48.8746,
        2.4381
      ],
      [
        48.8783,
        2.3973
      ]
    ],
    "eta": 0,
    "createdAt": "2026-05-29T04:16:00.000Z",
    "pickedUpAt": "2026-05-29T09:44:00.000Z",
    "inTransitAt": "2026-05-29T08:10:00.000Z",
    "deliveredAt": "2026-05-29T08:37:00.000Z"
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
        48.8792,
        2.647
      ],
      [
        48.8822,
        2.6023
      ],
      [
        48.8853,
        2.5689
      ],
      [
        48.882,
        2.5239
      ],
      [
        48.891,
        2.4868
      ],
      [
        48.89,
        2.4499
      ],
      [
        48.8943,
        2.4024
      ],
      [
        48.8922,
        2.366
      ],
      [
        48.9032,
        2.325
      ]
    ],
    "eta": 46,
    "createdAt": "2026-05-30T06:41:00.000Z",
    "pickedUpAt": "2026-05-30T09:50:00.000Z",
    "inTransitAt": "2026-05-30T06:00:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL010",
    "hospitalId": "H010",
    "hospitalName": "Hôpital Lariboisière",
    "driverId": "DRV010",
    "driverName": "Woman",
    "vehicleId": "VEH10",
    "items": [
      "Oxygen Cylinders x10",
      "PPE Kits x30",
      "Bandages x500"
    ],
    "status": "in_transit",
    "priority": "medium",
    "routePath": [
      [
        48.8704,
        2.6499
      ],
      [
        48.8772,
        2.5848
      ],
      [
        48.8812,
        2.5318
      ],
      [
        48.8835,
        2.4729
      ],
      [
        48.8842,
        2.4047
      ],
      [
        48.8822,
        2.346
      ]
    ],
    "eta": 55,
    "createdAt": "2026-05-30T06:22:00.000Z",
    "pickedUpAt": "2026-05-30T09:14:00.000Z",
    "inTransitAt": "2026-05-30T10:17:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL011",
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
    "status": "in_transit",
    "priority": "low",
    "routePath": [
      [
        48.8728,
        2.6429
      ],
      [
        48.8634,
        2.5892
      ],
      [
        48.8614,
        2.5317
      ],
      [
        48.8515,
        2.4801
      ],
      [
        48.8456,
        2.4255
      ],
      [
        48.8344,
        2.3686
      ]
    ],
    "eta": 15,
    "createdAt": "2026-05-30T04:20:00.000Z",
    "pickedUpAt": "2026-05-30T07:07:00.000Z",
    "inTransitAt": "2026-05-30T06:11:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL012",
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
    "status": "in_transit",
    "priority": "urgent",
    "routePath": [
      [
        48.8699,
        2.6441
      ],
      [
        48.8735,
        2.5761
      ],
      [
        48.8669,
        2.5109
      ],
      [
        48.8599,
        2.4477
      ],
      [
        48.8523,
        2.3846
      ],
      [
        48.8442,
        2.3172
      ]
    ],
    "eta": 56,
    "createdAt": "2026-05-30T05:55:00.000Z",
    "pickedUpAt": "2026-05-30T05:44:00.000Z",
    "inTransitAt": "2026-05-30T09:15:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL013",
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
    "status": "in_transit",
    "priority": "medium",
    "routePath": [
      [
        48.8774,
        2.6412
      ],
      [
        48.8714,
        2.6039
      ],
      [
        48.8743,
        2.5512
      ],
      [
        48.8756,
        2.5075
      ],
      [
        48.8748,
        2.4602
      ],
      [
        48.8776,
        2.4131
      ],
      [
        48.8729,
        2.3684
      ]
    ],
    "eta": 83,
    "createdAt": "2026-05-30T05:25:00.000Z",
    "pickedUpAt": "2026-05-30T06:30:00.000Z",
    "inTransitAt": "2026-05-30T06:07:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL014",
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
    "status": "in_transit",
    "priority": "low",
    "routePath": [
      [
        48.8781,
        2.643
      ],
      [
        48.8727,
        2.6039
      ],
      [
        48.8676,
        2.5624
      ],
      [
        48.854,
        2.5114
      ],
      [
        48.8544,
        2.4708
      ],
      [
        48.8428,
        2.4274
      ],
      [
        48.8402,
        2.3848
      ],
      [
        48.8404,
        2.3346
      ]
    ],
    "eta": 32,
    "createdAt": "2026-05-30T08:32:00.000Z",
    "pickedUpAt": "2026-05-30T05:26:00.000Z",
    "inTransitAt": "2026-05-30T08:46:00.000Z",
    "deliveredAt": null
  },
  {
    "id": "DEL015",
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
    "status": "picked_up",
    "priority": "urgent",
    "routePath": [
      [
        48.8794,
        2.6446
      ],
      [
        48.8689,
        2.5957
      ],
      [
        48.8634,
        2.5357
      ],
      [
        48.863,
        2.4869
      ],
      [
        48.8541,
        2.4339
      ],
      [
        48.8515,
        2.3807
      ],
      [
        48.849,
        2.329
      ],
      [
        48.8413,
        2.2771
      ]
    ],
    "eta": 71,
    "createdAt": "2026-05-30T04:20:00.000Z",
    "pickedUpAt": "2026-05-30T06:09:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL016",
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
    "status": "picked_up",
    "priority": "medium",
    "routePath": [
      [
        48.8698,
        2.6406
      ],
      [
        48.8799,
        2.5897
      ],
      [
        48.883,
        2.5289
      ],
      [
        48.8915,
        2.4795
      ],
      [
        48.8975,
        2.4211
      ],
      [
        48.8975,
        2.3588
      ],
      [
        48.9047,
        2.3074
      ]
    ],
    "eta": 44,
    "createdAt": "2026-05-30T06:06:00.000Z",
    "pickedUpAt": "2026-05-30T07:54:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL017",
    "hospitalId": "H007",
    "hospitalName": "Hôpital Henri-Mondor",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "vehicleId": "VEH07",
    "items": [
      "MRI Machine x1",
      "CT Scanner x1"
    ],
    "status": "picked_up",
    "priority": "low",
    "routePath": [
      [
        48.8728,
        2.6407
      ],
      [
        48.8616,
        2.6205
      ],
      [
        48.8516,
        2.5859
      ],
      [
        48.8387,
        2.5668
      ],
      [
        48.8298,
        2.532
      ],
      [
        48.8178,
        2.5063
      ],
      [
        48.7984,
        2.4773
      ],
      [
        48.7893,
        2.4529
      ]
    ],
    "eta": 69,
    "createdAt": "2026-05-30T08:51:00.000Z",
    "pickedUpAt": "2026-05-30T08:05:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL018",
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
    "status": "picked_up",
    "priority": "urgent",
    "routePath": [
      [
        48.8704,
        2.6431
      ],
      [
        48.8749,
        2.6096
      ],
      [
        48.8757,
        2.5766
      ],
      [
        48.8804,
        2.5424
      ],
      [
        48.881,
        2.5041
      ],
      [
        48.879,
        2.4666
      ],
      [
        48.8781,
        2.4395
      ],
      [
        48.8787,
        2.3996
      ]
    ],
    "eta": 23,
    "createdAt": "2026-05-30T07:32:00.000Z",
    "pickedUpAt": "2026-05-30T06:34:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL019",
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
    "status": "picked_up",
    "priority": "medium",
    "routePath": [
      [
        48.8705,
        2.6427
      ],
      [
        48.875,
        2.5968
      ],
      [
        48.8781,
        2.5575
      ],
      [
        48.8875,
        2.513
      ],
      [
        48.8843,
        2.465
      ],
      [
        48.8889,
        2.42
      ],
      [
        48.896,
        2.3744
      ],
      [
        48.9029,
        2.3282
      ]
    ],
    "eta": 25,
    "createdAt": "2026-05-30T04:37:00.000Z",
    "pickedUpAt": "2026-05-30T06:25:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL020",
    "hospitalId": "H010",
    "hospitalName": "Hôpital Lariboisière",
    "driverId": "DRV010",
    "driverName": "Woman",
    "vehicleId": "VEH10",
    "items": [
      "Oxygen Cylinders x10",
      "PPE Kits x30",
      "Bandages x500"
    ],
    "status": "picked_up",
    "priority": "low",
    "routePath": [
      [
        48.8774,
        2.641
      ],
      [
        48.8773,
        2.6053
      ],
      [
        48.8772,
        2.5674
      ],
      [
        48.8754,
        2.5314
      ],
      [
        48.8815,
        2.4938
      ],
      [
        48.8737,
        2.4626
      ],
      [
        48.8758,
        2.4259
      ],
      [
        48.8818,
        2.3856
      ],
      [
        48.8818,
        2.3532
      ]
    ],
    "eta": 37,
    "createdAt": "2026-05-30T07:12:00.000Z",
    "pickedUpAt": "2026-05-30T06:22:00.000Z",
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL021",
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
    "status": "assigned",
    "priority": "urgent",
    "routePath": [
      [
        48.8757,
        2.6472
      ],
      [
        48.8726,
        2.6014
      ],
      [
        48.8666,
        2.5628
      ],
      [
        48.8637,
        2.5275
      ],
      [
        48.8535,
        2.4899
      ],
      [
        48.8507,
        2.4442
      ],
      [
        48.8415,
        2.409
      ],
      [
        48.838,
        2.368
      ]
    ],
    "eta": 73,
    "createdAt": "2026-05-30T04:00:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL022",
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
    "status": "assigned",
    "priority": "medium",
    "routePath": [
      [
        48.877,
        2.6417
      ],
      [
        48.8709,
        2.6
      ],
      [
        48.8639,
        2.5611
      ],
      [
        48.8616,
        2.5211
      ],
      [
        48.859,
        2.4842
      ],
      [
        48.8596,
        2.4412
      ],
      [
        48.8534,
        2.3938
      ],
      [
        48.8515,
        2.3573
      ],
      [
        48.8444,
        2.3114
      ]
    ],
    "eta": 65,
    "createdAt": "2026-05-30T04:59:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL023",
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
    "status": "assigned",
    "priority": "low",
    "routePath": [
      [
        48.8765,
        2.65
      ],
      [
        48.8734,
        2.6032
      ],
      [
        48.87,
        2.5557
      ],
      [
        48.8786,
        2.512
      ],
      [
        48.8748,
        2.4622
      ],
      [
        48.8703,
        2.415
      ],
      [
        48.8754,
        2.3686
      ]
    ],
    "eta": 77,
    "createdAt": "2026-05-30T04:38:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL024",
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
    "status": "assigned",
    "priority": "urgent",
    "routePath": [
      [
        48.876,
        2.648
      ],
      [
        48.8746,
        2.6099
      ],
      [
        48.8618,
        2.5732
      ],
      [
        48.856,
        2.5316
      ],
      [
        48.8591,
        2.497
      ],
      [
        48.8555,
        2.4575
      ],
      [
        48.8435,
        2.412
      ],
      [
        48.8379,
        2.3798
      ],
      [
        48.8394,
        2.3416
      ]
    ],
    "eta": 64,
    "createdAt": "2026-05-30T04:34:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL025",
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
    "status": "assigned",
    "priority": "medium",
    "routePath": [
      [
        48.8752,
        2.6458
      ],
      [
        48.8687,
        2.5898
      ],
      [
        48.8689,
        2.5435
      ],
      [
        48.8626,
        2.4825
      ],
      [
        48.8548,
        2.435
      ],
      [
        48.8524,
        2.3813
      ],
      [
        48.8429,
        2.3271
      ],
      [
        48.8393,
        2.2752
      ]
    ],
    "eta": 19,
    "createdAt": "2026-05-30T06:39:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL026",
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
    "status": "in_warehouse",
    "priority": "low",
    "routePath": [
      [
        48.873,
        2.6435
      ],
      [
        48.8796,
        2.6036
      ],
      [
        48.8783,
        2.5634
      ],
      [
        48.8853,
        2.5225
      ],
      [
        48.8847,
        2.4731
      ],
      [
        48.8905,
        2.4303
      ],
      [
        48.8954,
        2.3927
      ],
      [
        48.8974,
        2.3514
      ],
      [
        48.8998,
        2.3012
      ]
    ],
    "eta": 20,
    "createdAt": "2026-05-30T06:50:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL027",
    "hospitalId": "H007",
    "hospitalName": "Hôpital Henri-Mondor",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "vehicleId": "VEH07",
    "items": [
      "MRI Machine x1",
      "CT Scanner x1"
    ],
    "status": "in_warehouse",
    "priority": "urgent",
    "routePath": [
      [
        48.876,
        2.6477
      ],
      [
        48.853,
        2.6099
      ],
      [
        48.839,
        2.5646
      ],
      [
        48.8284,
        2.5313
      ],
      [
        48.8034,
        2.4907
      ],
      [
        48.7937,
        2.45
      ]
    ],
    "eta": 38,
    "createdAt": "2026-05-30T06:14:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL028",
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
    "status": "in_warehouse",
    "priority": "medium",
    "routePath": [
      [
        48.8708,
        2.6461
      ],
      [
        48.8734,
        2.6136
      ],
      [
        48.8808,
        2.5792
      ],
      [
        48.8739,
        2.5448
      ],
      [
        48.8732,
        2.5079
      ],
      [
        48.8803,
        2.4662
      ],
      [
        48.882,
        2.4373
      ],
      [
        48.8793,
        2.4059
      ]
    ],
    "eta": 65,
    "createdAt": "2026-05-30T06:06:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL029",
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
    "status": "in_warehouse",
    "priority": "low",
    "routePath": [
      [
        48.8786,
        2.6433
      ],
      [
        48.8799,
        2.5937
      ],
      [
        48.8869,
        2.5355
      ],
      [
        48.8857,
        2.482
      ],
      [
        48.8913,
        2.4297
      ],
      [
        48.89,
        2.3822
      ],
      [
        48.9012,
        2.3245
      ]
    ],
    "eta": 59,
    "createdAt": "2026-05-30T04:34:00.000Z",
    "pickedUpAt": null,
    "inTransitAt": null,
    "deliveredAt": null
  },
  {
    "id": "DEL030",
    "hospitalId": "H010",
    "hospitalName": "Hôpital Lariboisière",
    "driverId": "DRV010",
    "driverName": "Woman",
    "vehicleId": "VEH10",
    "items": [
      "Oxygen Cylinders x10",
      "PPE Kits x30",
      "Bandages x500"
    ],
    "status": "in_warehouse",
    "priority": "urgent",
    "routePath": [
      [
        48.8737,
        2.6477
      ],
      [
        48.8789,
        2.5916
      ],
      [
        48.8812,
        2.5504
      ],
      [
        48.8823,
        2.5018
      ],
      [
        48.8833,
        2.45
      ],
      [
        48.878,
        2.3951
      ],
      [
        48.8762,
        2.3455
      ]
    ],
    "eta": 12,
    "createdAt": "2026-05-30T04:19:00.000Z",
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
    "createdAt": "2026-05-30T07:50:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ002",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "type": "break_request",
    "message": "Requesting 30-min break — fatigue after 6 consecutive deliveries",
    "status": "approved",
    "createdAt": "2026-05-30T06:30:00.000Z",
    "resolvedAt": "2026-05-30T06:35:00.000Z"
  },
  {
    "id": "REQ003",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "type": "vehicle_change",
    "message": "VEH06 AC malfunction — requesting swap to VEH07",
    "status": "pending",
    "createdAt": "2026-05-30T07:15:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ004",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "type": "overtime_request",
    "message": "Willing to extend shift 2 hours for pending urgent deliveries",
    "status": "pending",
    "createdAt": "2026-05-30T08:15:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ005",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "type": "route_change",
    "message": "Road blocked on D934 — requesting alternate route via A4",
    "status": "approved",
    "createdAt": "2026-05-30T05:45:00.000Z",
    "resolvedAt": "2026-05-30T05:50:00.000Z"
  },
  {
    "id": "REQ006",
    "driverId": "DRV003",
    "driverName": "Superman",
    "type": "delivery_request",
    "message": "Can handle DEL030 — already near NovaMed area",
    "status": "pending",
    "createdAt": "2026-05-30T08:20:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ007",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "type": "break_request",
    "message": "Need 15-min break for vehicle refuel",
    "status": "approved",
    "createdAt": "2026-05-30T09:59:00.000Z",
    "resolvedAt": "2026-05-30T09:05:00.000Z"
  },
  {
    "id": "REQ008",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "type": "vehicle_change",
    "message": "VEH04 battery low — need swap to VEH09",
    "status": "rejected",
    "createdAt": "2026-05-29T12:42:00.000Z",
    "resolvedAt": "2026-05-29T12:10:00.000Z"
  },
  {
    "id": "REQ009",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "type": "overtime_request",
    "message": "Available for evening emergency shift if needed",
    "status": "pending",
    "createdAt": "2026-05-30T11:30:00.000Z",
    "resolvedAt": null
  },
  {
    "id": "REQ010",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "type": "route_change",
    "message": "Traffic jam on N34 — requesting reroute through Lagny",
    "status": "approved",
    "createdAt": "2026-05-30T06:15:00.000Z",
    "resolvedAt": "2026-05-30T06:18:00.000Z"
  }
];

export const notifications = [
  {
    "id": "N001",
    "userId": "U001",
    "message": "New delivery request from Son Goku",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-30T07:50:00.000Z"
  },
  {
    "id": "N002",
    "userId": "U001",
    "message": "Diddy requests vehicle change — VEH06 AC issue",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-30T07:15:00.000Z"
  },
  {
    "id": "N003",
    "userId": "U001",
    "message": "Anirudh requests overtime extension",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-30T08:16:00.000Z"
  },
  {
    "id": "N004",
    "userId": "U001",
    "message": "DEL001 delivered to CityCare Hospital",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-29T05:45:00.000Z"
  },
  {
    "id": "N005",
    "userId": "U001",
    "message": "DEL003 delivered to Apollo Medical Center",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-29T07:20:00.000Z"
  },
  {
    "id": "N006",
    "userId": "U001",
    "message": "System backup completed — 245KB synced",
    "type": "system",
    "read": true,
    "createdAt": "2026-05-30T04:59:00.000Z"
  },
  {
    "id": "N007",
    "userId": "U001",
    "message": "Superman requests to take DEL030",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-30T08:20:00.000Z"
  },
  {
    "id": "N008",
    "userId": "U001",
    "message": "Homelander offers evening emergency shift",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-30T11:30:00.000Z"
  },
  {
    "id": "N009",
    "userId": "U001",
    "message": "3 items below restock level — check inventory",
    "type": "system",
    "read": false,
    "createdAt": "2026-05-30T05:08:00.000Z"
  },
  {
    "id": "N010",
    "userId": "U001",
    "message": "VEH08 scheduled for maintenance today",
    "type": "system",
    "read": true,
    "createdAt": "2026-05-30T04:30:00.000Z"
  },
  {
    "id": "N011",
    "userId": "U002",
    "message": "You have been assigned DEL009 to CityCare Hospital",
    "type": "assignment",
    "read": true,
    "createdAt": "2026-05-30T05:55:00.000Z"
  },
  {
    "id": "N012",
    "userId": "U002",
    "message": "DEL001 delivery confirmed — great job!",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-29T05:45:00.000Z"
  },
  {
    "id": "N013",
    "userId": "U003",
    "message": "You have been assigned DEL010 to MedicoPlus Clinic",
    "type": "assignment",
    "read": false,
    "createdAt": "2026-05-30T05:30:00.000Z"
  },
  {
    "id": "N014",
    "userId": "U004",
    "message": "You have been assigned DEL011 to Apollo Medical",
    "type": "assignment",
    "read": true,
    "createdAt": "2026-05-30T06:01:00.000Z"
  },
  {
    "id": "N015",
    "userId": "U005",
    "message": "Your delivery request has been approved",
    "type": "request",
    "read": false,
    "createdAt": "2026-05-30T06:18:00.000Z"
  },
  {
    "id": "N016",
    "userId": "U006",
    "message": "Your break request has been approved — 30min",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-30T06:35:00.000Z"
  },
  {
    "id": "N017",
    "userId": "U007",
    "message": "Vehicle change request rejected — VEH09 unavailable",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-29T12:10:00.000Z"
  },
  {
    "id": "N018",
    "userId": "U008",
    "message": "Route change approved — use A4 alternate",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-30T05:50:00.000Z"
  },
  {
    "id": "N019",
    "userId": "U009",
    "message": "Your break request approved — 15min refuel",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-30T09:05:00.000Z"
  },
  {
    "id": "N020",
    "userId": "U010",
    "message": "Vehicle swap rejected — charge VEH04 at next stop",
    "type": "request",
    "read": true,
    "createdAt": "2026-05-29T12:10:00.000Z"
  },
  {
    "id": "N021",
    "userId": "U011",
    "message": "Your order DEL001 has been delivered",
    "type": "delivery",
    "read": false,
    "createdAt": "2026-05-29T05:45:00.000Z"
  },
  {
    "id": "N022",
    "userId": "U011",
    "message": "New delivery DEL009 assigned — Driver: Anirudh, ETA 35min",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-30T05:05:00.000Z"
  },
  {
    "id": "N023",
    "userId": "U012",
    "message": "Delivery DEL010 in transit — ETA 22min",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-30T07:13:00.000Z"
  },
  {
    "id": "N024",
    "userId": "U013",
    "message": "Your order DEL003 has been delivered",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-29T07:20:00.000Z"
  },
  {
    "id": "N025",
    "userId": "U013",
    "message": "New delivery DEL011 assigned — Driver: Superman",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-30T06:05:00.000Z"
  },
  {
    "id": "N026",
    "userId": "U014",
    "message": "Delivery DEL012 picked up from warehouse",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-30T06:30:00.000Z"
  },
  {
    "id": "N027",
    "userId": "U015",
    "message": "Delivery DEL013 near your location — prepare receiving",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-30T08:45:00.000Z"
  },
  {
    "id": "N028",
    "userId": "U011",
    "message": "Delivery DEL009 is near your facility — ETA 5min",
    "type": "tracking",
    "read": false,
    "createdAt": "2026-05-30T08:50:00.000Z"
  },
  {
    "id": "N029",
    "userId": "U012",
    "message": "Your order DEL002 has been delivered",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-28T08:15:00.000Z"
  },
  {
    "id": "N030",
    "userId": "U014",
    "message": "Delivery DEL004 completed — signed by M. Renard",
    "type": "delivery",
    "read": true,
    "createdAt": "2026-05-27T09:30:00.000Z"
  }
];

export const logs = [
  {
    "id": "L001",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "ASSIGNED",
    "deliveryId": "DEL001",
    "timestamp": "2026-05-29T14:12:00.000Z",
    "details": "Assigned DEL001 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L002",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "PICKED_UP",
    "deliveryId": "DEL002",
    "timestamp": "2026-05-30T11:03:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L003",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "DISPATCHED",
    "deliveryId": "DEL003",
    "timestamp": "2026-05-29T06:13:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L004",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL004",
    "timestamp": "2026-05-27T07:54:00.000Z",
    "details": "Passing checkpoint — ETA 22min"
  },
  {
    "id": "L005",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL005",
    "timestamp": "2026-05-27T12:31:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L006",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "DELIVERED",
    "deliveryId": "DEL006",
    "timestamp": "2026-05-29T05:04:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L007",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-29T04:19:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L008",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-30T15:15:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L009",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-29T14:59:00.000Z",
    "details": "Shift completed — 4 deliveries today"
  },
  {
    "id": "L010",
    "driverId": "DRV010",
    "driverName": "Woman",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-27T05:04:00.000Z",
    "details": "Clocked in — Vehicle VEH10 checked"
  },
  {
    "id": "L011",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "ASSIGNED",
    "deliveryId": "DEL011",
    "timestamp": "2026-05-27T11:54:00.000Z",
    "details": "Assigned DEL011 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L012",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "PICKED_UP",
    "deliveryId": "DEL012",
    "timestamp": "2026-05-29T08:31:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L013",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "DISPATCHED",
    "deliveryId": "DEL013",
    "timestamp": "2026-05-27T07:51:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L014",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL014",
    "timestamp": "2026-05-29T15:24:00.000Z",
    "details": "Passing checkpoint — ETA 24min"
  },
  {
    "id": "L015",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL015",
    "timestamp": "2026-05-28T06:14:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L016",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "DELIVERED",
    "deliveryId": "DEL016",
    "timestamp": "2026-05-30T12:02:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L017",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-29T13:01:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L018",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-30T12:18:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L019",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-29T04:49:00.000Z",
    "details": "Shift completed — 4 deliveries today"
  },
  {
    "id": "L020",
    "driverId": "DRV010",
    "driverName": "Woman",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-28T13:01:00.000Z",
    "details": "Clocked in — Vehicle VEH10 checked"
  },
  {
    "id": "L021",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "ASSIGNED",
    "deliveryId": "DEL021",
    "timestamp": "2026-05-30T05:13:00.000Z",
    "details": "Assigned DEL021 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L022",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "PICKED_UP",
    "deliveryId": "DEL022",
    "timestamp": "2026-05-29T07:46:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L023",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "DISPATCHED",
    "deliveryId": "DEL023",
    "timestamp": "2026-05-30T04:05:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L024",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL024",
    "timestamp": "2026-05-30T13:29:00.000Z",
    "details": "Passing checkpoint — ETA 17min"
  },
  {
    "id": "L025",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL025",
    "timestamp": "2026-05-27T07:55:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L026",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "DELIVERED",
    "deliveryId": "DEL026",
    "timestamp": "2026-05-30T04:51:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L027",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-29T04:44:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L028",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-27T06:48:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L029",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-27T09:43:00.000Z",
    "details": "Shift completed — 5 deliveries today"
  },
  {
    "id": "L030",
    "driverId": "DRV010",
    "driverName": "Woman",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-27T15:01:00.000Z",
    "details": "Clocked in — Vehicle VEH10 checked"
  },
  {
    "id": "L031",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "ASSIGNED",
    "deliveryId": "DEL001",
    "timestamp": "2026-05-27T14:30:00.000Z",
    "details": "Assigned DEL001 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L032",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "PICKED_UP",
    "deliveryId": "DEL002",
    "timestamp": "2026-05-29T15:46:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L033",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "DISPATCHED",
    "deliveryId": "DEL003",
    "timestamp": "2026-05-27T12:59:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L034",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL004",
    "timestamp": "2026-05-28T14:10:00.000Z",
    "details": "Passing checkpoint — ETA 12min"
  },
  {
    "id": "L035",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL005",
    "timestamp": "2026-05-30T05:12:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L036",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "DELIVERED",
    "deliveryId": "DEL006",
    "timestamp": "2026-05-27T06:49:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L037",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-29T11:37:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L038",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-28T06:58:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L039",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-29T09:48:00.000Z",
    "details": "Shift completed — 8 deliveries today"
  },
  {
    "id": "L040",
    "driverId": "DRV010",
    "driverName": "Woman",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-28T06:12:00.000Z",
    "details": "Clocked in — Vehicle VEH10 checked"
  },
  {
    "id": "L041",
    "driverId": "DRV001",
    "driverName": "Anirudh",
    "action": "ASSIGNED",
    "deliveryId": "DEL011",
    "timestamp": "2026-05-29T14:11:00.000Z",
    "details": "Assigned DEL011 to Hôpital Pitié-Salpêtrière"
  },
  {
    "id": "L042",
    "driverId": "DRV002",
    "driverName": "Homelander",
    "action": "PICKED_UP",
    "deliveryId": "DEL012",
    "timestamp": "2026-05-30T14:02:00.000Z",
    "details": "Items loaded from warehouse"
  },
  {
    "id": "L043",
    "driverId": "DRV003",
    "driverName": "Superman",
    "action": "DISPATCHED",
    "deliveryId": "DEL013",
    "timestamp": "2026-05-28T08:50:00.000Z",
    "details": "En route to Hôpital Saint-Louis"
  },
  {
    "id": "L044",
    "driverId": "DRV004",
    "driverName": "Son Goku",
    "action": "IN_TRANSIT",
    "deliveryId": "DEL014",
    "timestamp": "2026-05-27T06:06:00.000Z",
    "details": "Passing checkpoint — ETA 32min"
  },
  {
    "id": "L045",
    "driverId": "DRV005",
    "driverName": "Epstein",
    "action": "NEAR_DELIVERY",
    "deliveryId": "DEL015",
    "timestamp": "2026-05-30T09:36:00.000Z",
    "details": "500m from Hôpital Georges-Pompidou"
  },
  {
    "id": "L046",
    "driverId": "DRV006",
    "driverName": "Diddy",
    "action": "DELIVERED",
    "deliveryId": "DEL016",
    "timestamp": "2026-05-27T04:19:00.000Z",
    "details": "Delivery confirmed at Hôpital Beaujon"
  },
  {
    "id": "L047",
    "driverId": "DRV007",
    "driverName": "Vegeta",
    "action": "BREAK_START",
    "deliveryId": null,
    "timestamp": "2026-05-27T14:07:00.000Z",
    "details": "Break started — 15min"
  },
  {
    "id": "L048",
    "driverId": "DRV008",
    "driverName": "Tom Cruise",
    "action": "BREAK_END",
    "deliveryId": null,
    "timestamp": "2026-05-27T10:35:00.000Z",
    "details": "Break ended — resuming route"
  },
  {
    "id": "L049",
    "driverId": "DRV009",
    "driverName": "Vin Diesel",
    "action": "SHIFT_END",
    "deliveryId": null,
    "timestamp": "2026-05-27T07:13:00.000Z",
    "details": "Shift completed — 5 deliveries today"
  },
  {
    "id": "L050",
    "driverId": "DRV010",
    "driverName": "Woman",
    "action": "SHIFT_START",
    "deliveryId": null,
    "timestamp": "2026-05-28T11:35:00.000Z",
    "details": "Clocked in — Vehicle VEH10 checked"
  }
];

export let lastBackup = {
  "status": "synced",
  "timestamp": "2026-05-30T04:49:00.000Z",
  "id": "BKP-20260528060000",
  "sizeKb": 245,
  "records": {
    "users": 16,
    "deliveries": 30,
    "logs": 50,
    "inventory": 20
  }
};
