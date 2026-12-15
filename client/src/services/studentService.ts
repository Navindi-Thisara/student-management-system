const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured.");
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || `Request failed with status ${response.status}`
    );
  }

  return data as T;
}

export const getStudents = () =>
  apiRequest("/students");

export const getStudentById = (id: number) =>
  apiRequest(`/students/${id}`);

export const createStudent = (student: unknown) =>
  apiRequest("/students", {
    method: "POST",
    body: JSON.stringify(student),
  });

export const updateStudent = (id: number, student: unknown) =>
  apiRequest(`/students/${id}`, {
    method: "PUT",
    body: JSON.stringify(student),
  });

export const deleteStudent = (id: number) =>
  apiRequest(`/students/${id}`, {
    method: "DELETE",
  });
