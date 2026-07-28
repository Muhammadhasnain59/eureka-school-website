import { useMutation } from "@tanstack/react-query";
import { submitAdmissionsInquiry, submitContactMessage } from "./client";
import type { AdmissionsFormValues, ContactFormValues } from "@eureka/shared";

export function useAdmissionsMutation() {
  return useMutation({
    mutationFn: (payload: AdmissionsFormValues) => submitAdmissionsInquiry(payload),
  });
}

export function useContactMutation() {
  return useMutation({
    mutationFn: (payload: ContactFormValues) => submitContactMessage(payload),
  });
}
