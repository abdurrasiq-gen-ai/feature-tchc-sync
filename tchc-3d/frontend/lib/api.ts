import type {
  AppointmentValues,
  CallbackValues,
  ContactValues,
} from "./schemas";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:8000";

export interface ApiSuccess {
  success: boolean;
  id: number;
  message: string;
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    const detail =
      data && typeof data === "object" && "detail" in (data as object)
        ? String((data as { detail: unknown }).detail)
        : `Request failed (${res.status}). Please call us instead.`;
    throw new Error(detail);
  }
  return data as T;
}

export function submitAppointment(values: AppointmentValues) {
  return postJson<ApiSuccess>("/api/appointments", {
    name: values.name,
    phone: values.phone,
    email: values.email || null,
    service: values.service || null,
    preferred_date: values.preferredDate || null,
    preferred_time: values.preferredTime || null,
    message: values.message,
  });
}

export function submitContact(values: ContactValues) {
  return postJson<ApiSuccess>("/api/contacts", {
    name: values.name,
    phone: values.phone,
    email: values.email || null,
    message: values.message,
  });
}

export interface BackendService {
  slug: string;
  name: string;
}

/** Service catalogue from the backend (GET /api/services). */
export async function fetchServices(): Promise<BackendService[]> {
  const res = await fetch(`${API_BASE}/api/services`);
  if (!res.ok) {
    throw new Error(`Services unavailable (${res.status})`);
  }
  const data: unknown = await res.json();
  if (!Array.isArray(data)) return [];
  return data
    .filter((s) => typeof s === "object" && s !== null && "name" in s)
    .map((s) => {
      const o = s as Record<string, unknown>;
      return { slug: String(o.slug ?? ""), name: String(o.name) };
    })
    .filter((s) => s.name.length > 0);
}

export function submitCallback(values: CallbackValues) {
  return postJson<ApiSuccess>("/api/callback-request", {
    name: values.name,
    phone: values.phone,
    service: values.service || null,
    preferred_time: values.preferredTime || null,
  });
}
