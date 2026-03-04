// Storage simplified — data goes to Google Sheets via webhook
// No database needed for this project

export interface IStorage {
  createAuditRequest(request: any): Promise<any>;
}

export class SheetStorage implements IStorage {
  async createAuditRequest(request: any): Promise<any> {
    // Data will be sent to Google Sheets from the frontend
    // This is just a pass-through for API compatibility
    console.log("Audit request received:", request);
    return { ...request, id: Date.now(), createdAt: new Date() };
  }
}

export const storage = new SheetStorage();
