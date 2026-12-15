import type { Student, StudentFormData } from "../types/Student";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface ApiStudent {
  id: number;
  student_id: string;
  full_name: string;
  email: string;
  phone: string;
  gender: string;
  date_of_birth: string;
  course: string;
  address: string;
  created_at: string;
  updated_at?: string;
}

interface ApiResponse<T> {
  success: boolean;
  count?: number;
  data: T;
  message?: string;
}

const mapStudent = (student: ApiStudent): Student => ({
  id: student.id,
  studentId: student.student_id,
  fullName: student.full_name,
  email: student.email,
  phone: student.phone,
  gender: student.gender,
  dateOfBirth: student.date_of_birth.slice(0, 10),
  course: student.course,
  address: student.address,
  createdAt: student.created_at,
});

const mapStudentToApi = (student: StudentFormData) => ({
  student_id: student.studentId,
  full_name: student.fullName,
  email: student.email,
  phone: student.phone,
  gender: student.gender,
  date_of_birth: student.dateOfBirth,
  course: student.course,
  address: student.address,
});

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success === false) {
    throw new Error(
      result?.message || `Request failed with status ${response.status}`
    );
  }

  return result as T;
}

// GET all students
export const getStudents = async (): Promise<Student[]> => {
  const response = await apiRequest<ApiResponse<ApiStudent[]>>("/students");

  return response.data.map(mapStudent);
};

// GET one student
export const getStudentById = async (id: number): Promise<Student> => {
  const response = await apiRequest<ApiResponse<ApiStudent>>(
    `/students/${id}`
  );

  return mapStudent(response.data);
};

// POST new student
export const createStudent = async (
  student: StudentFormData
): Promise<Student> => {
  const response = await apiRequest<ApiResponse<ApiStudent>>("/students", {
    method: "POST",
    body: JSON.stringify(mapStudentToApi(student)),
  });

  return mapStudent(response.data);
};

// PUT updated student
export const updateStudent = async (
  id: number,
  student: StudentFormData
): Promise<Student> => {
  const response = await apiRequest<ApiResponse<ApiStudent>>(
    `/students/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(mapStudentToApi(student)),
    }
  );

  return mapStudent(response.data);
};

// DELETE student
export const deleteStudent = async (id: number): Promise<void> => {
  await apiRequest<ApiResponse<null>>(`/students/${id}`, {
    method: "DELETE",
  });
};
