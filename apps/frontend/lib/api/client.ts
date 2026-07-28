const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL && typeof window !== "undefined") {
  console.warn("NEXT_PUBLIC_API_URL is not set — form submissions will fail.");
}

export class ApiError extends Error {
  status: number;
  details?: Record<string, string[]>;

  constructor(message: string, status: number, details?: Record<string, string[]>) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function post<TInput, TOutput>(path: string, body: TInput): Promise<TOutput> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(data.error || "Something went wrong. Please try again.", res.status, data.details);
  }

  return data as TOutput;
}

export interface SubmitResponse {
  ok: true;
  id: string;
}

export function submitAdmissionsInquiry(payload: unknown) {
  return post<unknown, SubmitResponse>("/admissions", payload);
}

export function submitContactMessage(payload: unknown) {
  return post<unknown, SubmitResponse>("/contact", payload);
}
