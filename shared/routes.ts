import { z } from "zod";
import { insertAuditRequestSchema, auditRequests } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  auditRequests: {
    create: {
      method: "POST" as const,
      path: "/api/audit-requests" as const,
      input: insertAuditRequestSchema,
      responses: {
        201: z.custom<typeof auditRequests.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type AuditRequestInput = z.infer<typeof api.auditRequests.create.input>;
export type AuditRequestResponse = z.infer<typeof api.auditRequests.create.responses[201]>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;
export type InternalError = z.infer<typeof errorSchemas.internal>;
