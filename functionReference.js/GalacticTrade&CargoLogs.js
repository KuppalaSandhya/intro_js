const shipments = [
  {
    id: "SHP-101",
    captain: "  aria vance ",
    origin: "Mars",
    destination: "Europa",
    status: "DELIVERED",
    priority: 1,
    cargo: [
      {item: "Helium-3", weight: 120, valuePerUnit: 500, hazardous: true},
      {item: "Water Ice", weight: 300, valuePerUnit: 40, hazardous: false},
    ],
  },

  {
    id: "SHP-102",
    captain: "kaelen thorne",
    origin: "Earth",
    destination: "Mars",
    status: "IN_TRANSIT",
    priority: 2,
    cargo: [
      {item: "Microchips", weight: 15, valuePerUnit: 2000, hazardous: false},
      {item: "Solar Panels", weight: 85, valuePerUnit: 300, hazardous: false},
      {item: "Medical Kits", weight: 25, valuePerUnit: 800, hazardous: false},
    ],
  },
  {
    id: "SHP-103",
    captain: "  LYRA CHEN  ",
    origin: "Belt-04",
    destination: "Earth",
    status: "DELIVERED",
    priority: 1,
    cargo: [
      {item: "Platinum Ore", weight: 200, valuePerUnit: 950, hazardous: false},
      {item: "Uranium Rods", weight: 50, valuePerUnit: 3200, hazardous: true},
    ],
  },
  {
    id: "SHP-104",
    captain: "darius cole",
    origin: "Europa",
    destination: "Titan",
    status: "DELAYED",
    priority: 3,
    cargo: [
      {item: "Bio-Samples", weight: 10, valuePerUnit: 4500, hazardous: true},
      {item: "Drill Bits", weight: 140, valuePerUnit: 120, hazardous: false},
    ],
  },
  {
    id: "SHP-105",
    captain: "aria vance",
    origin: "Titan",
    destination: "Belt-04",
    status: "DELIVERED",
    priority: 2,
    cargo: [
      {item: "Methane Fuel", weight: 400, valuePerUnit: 110, hazardous: true},
      {item: "Rations", weight: 90, valuePerUnit: 60, hazardous: false},
    ],
  },
  {
    id: "SHP-106",
    captain: "  Soren Vex",
    origin: "Mars",
    destination: "Earth",
    status: "CANCELLED",
    priority: 3,
    cargo: [
      {item: "Iron Ingots", weight: 500, valuePerUnit: 30, hazardous: false},
    ],
  },
];

const getRiskLevel = (priority) => {
  let level = "UNKNOWN";
  switch (priority) {
    case 1:
      level = "CRITICAL";
      break;
    case 2:
      level = "ELEVATED";
      break;
    case 3:
      level = "STANDARD";
      break;
  }
  return level;
};

const addCargoWeight = (accumulater, cargo) => accumulater + cargo.weight;

const mul = (cargo) => cargo.valuePerUnit * cargo.weight;

const add = (accumulater, elment) => accumulater + elment;

const combinedName = (string) => string[0].toUpperCase() + string.slice(1);

const formatName = (captain) => {
  return captain.toLowerCase().trim().split(" ").map(combinedName).join(" ");
};

const summarizeShipments = (shipment) => {
  const {id, captain, origin, destination, priority, cargo} = shipment;
  const formattedName = formatName(captain);
  const route = origin + " -> " + destination;
  const totalWeight = cargo.reduce(addCargoWeight, 0);
  const totalValue = cargo.map(mul).reduce(add, 0);
  const riskLevel = getRiskLevel(priority);

  return {
    id,
    captain: formattedName,
    route,
    totalWeight,
    totalValue,
    riskLevel,
  };
};

const isStatusValid = (shipment) => shipment.status !== "CANCELLED";

const result = (shipments) =>
  shipments.filter(isStatusValid).map(summarizeShipments);

console.log(result(shipments));
