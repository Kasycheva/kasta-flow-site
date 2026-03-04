import { useMutation } from "@tanstack/react-query";
import { api, buildUrl, type AuditRequestInput, type AuditRequestResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateAuditRequest() {
  const { toast } = useToast();

  return useMutation<AuditRequestResponse, Error, AuditRequestInput>({
    mutationFn: async (data: AuditRequestInput) => {
      const validated = api.auditRequests.create.input.parse(data);
      const res = await fetch(api.auditRequests.create.path, {
        method: api.auditRequests.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Validation failed");
        }
        throw new Error("Failed to submit request");
      }

      return api.auditRequests.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Request received!",
        description: "We will get back to you within 48 hours.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
      });
    },
  });
}
