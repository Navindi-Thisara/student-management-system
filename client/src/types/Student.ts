export interface Student {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
  course: string;
  address: string;
  createdAt: string;
}

export type StudentFormData = Omit<Student, "id" | "createdAt">;
