import { Edit2, Trash2, Users, Mail, Phone } from "lucide-react";
import type { Student } from "../types/Student";

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

const StudentTable = ({
  students,
  onEdit,
  onDelete,
}: StudentTableProps) => {
  if (students.length === 0) {
    return (
      <div className="empty-state table-empty">
        <div className="empty-icon">
          <Users size={27} />
        </div>

        <h3>No students found</h3>
        <p>
          Try changing your search or filters, or add a new student.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Student ID</th>
            <th>Contact details</th>
            <th>Course</th>
            <th>Gender</th>
            <th className="actions-heading">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-profile">
                  <div className="student-avatar">
                    {student.fullName.charAt(0).toUpperCase()}
                  </div>

                  <div className="student-identity">
                    <strong>{student.fullName}</strong>
                    <span>{student.email}</span>
                  </div>
                </div>
              </td>

              <td>
                <span className="student-id">
                  {student.studentId}
                </span>
              </td>

              <td>
                <div className="contact-details">
                  <span>
                    <Mail size={13} />
                    {student.email}
                  </span>

                  <span>
                    <Phone size={13} />
                    {student.phone}
                  </span>
                </div>
              </td>

              <td>
                <span className="course-name">
                  {student.course}
                </span>
              </td>

              <td>
                <span
                  className={`gender-badge ${student.gender.toLowerCase()}`}
                >
                  {student.gender}
                </span>
              </td>

              <td>
                <div className="action-buttons">
                  <button
                    type="button"
                    className="action-btn edit-btn"
                    onClick={() => onEdit(student)}
                    title="Edit student"
                    aria-label={`Edit ${student.fullName}`}
                  >
                    <Edit2 size={15} />
                  </button>

                  <button
                    type="button"
                    className="action-btn delete-btn"
                    onClick={() => onDelete(student)}
                    title="Delete student"
                    aria-label={`Delete ${student.fullName}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
