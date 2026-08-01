export interface CTQCategory {
  id: string;
  name: string;
  description?: string;
}

export const CTQ_TRAINING_CATALOG: CTQCategory[] = [
  { id: "torque", name: "Critical Torque Inspection", description: "Verify torque values for key fasteners" },
  { id: "harness", name: "Wiring Harness Routing Check", description: "Ensure harness clearance and no pinching" },
  { id: "clearance", name: "Component Clearance & Gap", description: "Check gaps and flushness tolerances" },
  { id: "leakage", name: "Fluid & Air Leakage Check", description: "Verify seal integrity on tanks and lines" },
];
