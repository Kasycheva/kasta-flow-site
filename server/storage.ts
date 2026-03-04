import { db } from "./db";
import {
  auditRequests,
  type InsertAuditRequest,
  type AuditRequest
} from "@shared/schema";

export interface IStorage {
  createAuditRequest(request: InsertAuditRequest): Promise<AuditRequest>;
}

export class DatabaseStorage implements IStorage {
  async createAuditRequest(request: InsertAuditRequest): Promise<AuditRequest> {
    const [result] = await db.insert(auditRequests).values(request).returning();
    return result;
  }
}

export const storage = new DatabaseStorage();
