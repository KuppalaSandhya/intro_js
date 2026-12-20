1. summarizeShipments(shipments)
	• Ignore "CANCELLED" shipments.
	• Return an array of objects containing:
		• id
		• captain: Trimmed and formatted in Title Case (e.g., "Aria Vance").
		• route: Formatted as "Origin -> Destination".
		• totalWeight: Sum of weights of all cargo items in that shipment.
		• totalValue: Sum of weight * valuePerUnit across all cargo items.
		• riskLevel: Determined via switch on priority (1 → "CRITICAL", 2 → "ELEVATED", 3 → "STANDARD", default → "UNKNOWN").
2. getHazardousManifest(shipments, minItemValue)
	• Extract all hazardous cargo items across all non-cancelled shipments whose total item value (weight * valuePerUnit) is at least minItemValue.
	• Return an array of objects: { shipmentId, item, totalItemValue }.
3. buildFleetAnalytics(shipments, ...excludedStatuses)
	• Exclude any shipment whose status is in excludedStatuses.
	• Return a single analytics object built using reduce:javascript
{
  activeShipmentsCount: 0,
  grandTotalValue: 0,
  highestValueShipmentId: null, // ID of the shipment with max totalValue
  captainTotals: {
    // e.g. "Aria Vance": 121400 (sum of totalValue per normalized captain)
  }
}
