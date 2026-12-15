export interface Student {
  id: number;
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
