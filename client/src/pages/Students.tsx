import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Users,
  SlidersHorizontal,
  Filter,
  UserRoundCheck,
} from "lucide-react";

import type { Student, StudentFormData } from "../types/Student";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

interface StudentsProps {
  students: Student[];
  onAdd: (data: StudentFormData) => Promise<void>;
  onUpdate: (id: number, data: StudentFormData) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  initialSearch: string;
}

const Students = ({
  students,
  onAdd,
  onUpdate,
  onDelete,
  initialSearch,
}: StudentsProps) => {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setSearchTerm(initialSearch);
  }, [initialSearch]);

  const courses = [
    "All",
    ...Array.from(
      new Set(students.map((student) => student.course))
    ).sort(),
  ];

  const filteredStudents = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch = [
        student.fullName,
        student.studentId,
        student.email,
        student.phone,
        student.course,
      ].some((value) => value.toLowerCase().includes(search));

      const matchesCourse =
        selectedCourse === "All" || student.course === selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }, [students, searchTerm, selectedCourse]);

  const openAddForm = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingStudent(null);
  };

  const handleFormSubmit = async (data: StudentFormData) => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      if (editingStudent) {
        await onUpdate(editingStudent.id, data);
      } else {
        await onAdd(data);
      }

      closeForm();
    } catch (error) {
      console.error("Failed to save student:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Unable to save student. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (student: Student) => {
    const confirmed = window.confirm(
      `Delete ${student.fullName} (${student.studentId})? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await onDelete(student.id);
    } catch (error) {
      console.error("Failed to delete student:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Unable to delete student. Please try again."
      );
    }
  };

  return (
    <div className="page-content">
      <section className="page-heading">
        <div>
          <div className="eyebrow">
            <Users size={14} /> PEOPLE & RECORDS
          </div>
          <h2>Student directory</h2>
          <p>Keep student information organized and up to date.</p>
        </div>

        <button
          className="btn-primary"
          onClick={openAddForm}
          disabled={isSubmitting}
        >
          <Plus size={18} /> Add new student
        </button>
      </section>

      <section className="directory-overview">
        <div className="directory-overview-icon">
          <UserRoundCheck size={22} />
        </div>

        <div>
          <span>Total registered students</span>
          <strong>{students.length.toLocaleString()}</strong>
        </div>

        <div className="directory-overview-note">
          Student records stored in the database
        </div>
      </section>

      <section className="content-card directory-card">
        <div className="directory-toolbar">
          <div className="toolbar-title">
            <h3>All students</h3>
            <p>Search, filter, update or remove student records.</p>
          </div>

          <div className="toolbar-controls">
            <label className="search-box">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search students"
              />

              {searchTerm && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </label>

            <label className="filter-box">
              <Filter size={16} />

              <select
                value={selectedCourse}
                onChange={(event) => setSelectedCourse(event.target.value)}
                aria-label="Filter by course"
              >
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course === "All" ? "All courses" : course}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <StudentTable
          students={filteredStudents}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />

        <div className="table-footer">
          <span>
            Showing <strong>{filteredStudents.length}</strong> of{" "}
            <strong>{students.length}</strong> students
          </span>

          {(searchTerm || selectedCourse !== "All") && (
            <button
              className="reset-filters"
              onClick={() => {
                setSearchTerm("");
                setSelectedCourse("All");
              }}
            >
              <SlidersHorizontal size={14} /> Clear filters
            </button>
          )}
        </div>
      </section>

      {isFormOpen && (
        <StudentForm
          initialStudent={editingStudent}
          students={students}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
        />
      )}
    </div>
  );
};

export default Students;
