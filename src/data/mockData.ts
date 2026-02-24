export interface Store {
  id: string;
  name: string;
  location: string;
  healthScore: number;
  riskLevel: "Low" | "Medium" | "High";
  itemsAtRisk: number;
  valueAtRisk: number;
  actionNeeded: string;
}

export interface Product {
  id: string;
  name: string;
  storeId: string;
  storeName: string;
  quantity: number;
  daysRemaining: number;
  riskLevel: "Low" | "Medium" | "High";
  category: string;
  mrp: number;
}

export interface Transfer {
  id: string;
  sourceStore: string;
  destinationStore: string;
  product: string;
  quantity: number;
  estimatedSavings: number;
  status: "pending" | "approved" | "ignored";
}

export interface Action {
  id: string;
  type: "discount" | "prioritize" | "avoid_reorder";
  product: string;
  store: string;
  explanation: string;
  status: "pending" | "done";
}

export const stores: Store[] = [
  { id: "s1", name: "MedPlus - Koramangala", location: "Bengaluru", healthScore: 82, riskLevel: "Medium", itemsAtRisk: 14, valueAtRisk: 28500, actionNeeded: "Transfer 5 items" },
  { id: "s2", name: "MedPlus - Indiranagar", location: "Bengaluru", healthScore: 91, riskLevel: "Low", itemsAtRisk: 4, valueAtRisk: 6200, actionNeeded: "Monitor" },
  { id: "s3", name: "MedPlus - HSR Layout", location: "Bengaluru", healthScore: 67, riskLevel: "High", itemsAtRisk: 23, valueAtRisk: 52800, actionNeeded: "Urgent discount" },
  { id: "s4", name: "MedPlus - Whitefield", location: "Bengaluru", healthScore: 88, riskLevel: "Low", itemsAtRisk: 7, valueAtRisk: 11400, actionNeeded: "Monitor" },
  { id: "s5", name: "MedPlus - JP Nagar", location: "Bengaluru", healthScore: 74, riskLevel: "Medium", itemsAtRisk: 18, valueAtRisk: 34100, actionNeeded: "Transfer 8 items" },
  { id: "s6", name: "MedPlus - Marathahalli", location: "Bengaluru", healthScore: 59, riskLevel: "High", itemsAtRisk: 31, valueAtRisk: 71200, actionNeeded: "Urgent action" },
];

export const products: Product[] = [
  { id: "p1", name: "Amoxicillin 500mg", storeId: "s3", storeName: "MedPlus - HSR Layout", quantity: 120, daysRemaining: 3, riskLevel: "High", category: "Antibiotics", mrp: 85 },
  { id: "p2", name: "Crocin Advance", storeId: "s6", storeName: "MedPlus - Marathahalli", quantity: 200, daysRemaining: 5, riskLevel: "High", category: "Pain Relief", mrp: 32 },
  { id: "p3", name: "ORS Sachets", storeId: "s1", storeName: "MedPlus - Koramangala", quantity: 80, daysRemaining: 7, riskLevel: "Medium", category: "OTC", mrp: 22 },
  { id: "p4", name: "Insulin Glargine", storeId: "s3", storeName: "MedPlus - HSR Layout", quantity: 15, daysRemaining: 4, riskLevel: "High", category: "Diabetes", mrp: 1450 },
  { id: "p5", name: "Pantoprazole 40mg", storeId: "s5", storeName: "MedPlus - JP Nagar", quantity: 90, daysRemaining: 12, riskLevel: "Medium", category: "Gastro", mrp: 65 },
  { id: "p6", name: "Cetirizine 10mg", storeId: "s1", storeName: "MedPlus - Koramangala", quantity: 300, daysRemaining: 18, riskLevel: "Low", category: "Allergy", mrp: 18 },
  { id: "p7", name: "Azithromycin 250mg", storeId: "s6", storeName: "MedPlus - Marathahalli", quantity: 45, daysRemaining: 6, riskLevel: "High", category: "Antibiotics", mrp: 120 },
  { id: "p8", name: "Dolo 650", storeId: "s5", storeName: "MedPlus - JP Nagar", quantity: 500, daysRemaining: 22, riskLevel: "Low", category: "Pain Relief", mrp: 30 },
  { id: "p9", name: "Metformin 500mg", storeId: "s2", storeName: "MedPlus - Indiranagar", quantity: 60, daysRemaining: 10, riskLevel: "Medium", category: "Diabetes", mrp: 45 },
  { id: "p10", name: "Vitamin D3 Drops", storeId: "s4", storeName: "MedPlus - Whitefield", quantity: 25, daysRemaining: 8, riskLevel: "Medium", category: "Supplements", mrp: 320 },
  { id: "p11", name: "Omeprazole 20mg", storeId: "s3", storeName: "MedPlus - HSR Layout", quantity: 150, daysRemaining: 2, riskLevel: "High", category: "Gastro", mrp: 55 },
  { id: "p12", name: "Paracetamol Syrup", storeId: "s6", storeName: "MedPlus - Marathahalli", quantity: 70, daysRemaining: 4, riskLevel: "High", category: "Pediatric", mrp: 68 },
];

export const initialTransfers: Transfer[] = [
  { id: "t1", sourceStore: "MedPlus - HSR Layout", destinationStore: "MedPlus - Indiranagar", product: "Amoxicillin 500mg", quantity: 60, estimatedSavings: 5100, status: "pending" },
  { id: "t2", sourceStore: "MedPlus - Marathahalli", destinationStore: "MedPlus - Whitefield", product: "Crocin Advance", quantity: 100, estimatedSavings: 3200, status: "pending" },
  { id: "t3", sourceStore: "MedPlus - Koramangala", destinationStore: "MedPlus - JP Nagar", product: "ORS Sachets", quantity: 40, estimatedSavings: 880, status: "pending" },
  { id: "t4", sourceStore: "MedPlus - HSR Layout", destinationStore: "MedPlus - Whitefield", product: "Insulin Glargine", quantity: 8, estimatedSavings: 11600, status: "pending" },
  { id: "t5", sourceStore: "MedPlus - Marathahalli", destinationStore: "MedPlus - Indiranagar", product: "Azithromycin 250mg", quantity: 20, estimatedSavings: 2400, status: "pending" },
];

export const initialActions: Action[] = [
  { id: "a1", type: "discount", product: "Omeprazole 20mg", store: "MedPlus - HSR Layout", explanation: "Only 2 days remaining. Apply 30% discount to clear 150 units before expiry.", status: "pending" },
  { id: "a2", type: "prioritize", product: "Paracetamol Syrup", store: "MedPlus - Marathahalli", explanation: "4 days left. Move to front shelf and prioritize in billing suggestions.", status: "pending" },
  { id: "a3", type: "avoid_reorder", product: "Amoxicillin 500mg", store: "MedPlus - HSR Layout", explanation: "Current stock of 120 units expires in 3 days. Do not reorder until cleared.", status: "pending" },
  { id: "a4", type: "discount", product: "Insulin Glargine", store: "MedPlus - HSR Layout", explanation: "High-value item (₹1,450/unit). Apply 20% discount and notify regular customers.", status: "pending" },
  { id: "a5", type: "prioritize", product: "Crocin Advance", store: "MedPlus - Marathahalli", explanation: "200 units expiring in 5 days. Bundle with complementary products.", status: "pending" },
  { id: "a6", type: "avoid_reorder", product: "Pantoprazole 40mg", store: "MedPlus - JP Nagar", explanation: "90 units with 12 days remaining and slow velocity. Skip next reorder cycle.", status: "pending" },
];
