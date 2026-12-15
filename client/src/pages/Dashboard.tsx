import {
  Users, GraduationCap, UserRound, BookOpen, ArrowUpRight,
  ArrowRight, CalendarDays, Sparkles, UserPlus
} from "lucide-react";
import type { Student } from "../types/Student";
import StatCard from "../components/StatCard";

interface DashboardProps {
  students: Student[];
  onNavigate: (page: string) => void;
}

const Dashboard = ({ students, onNavigate }: DashboardProps) => {
  const maleCount = students.filter((student) => student.gender === "Male").length;
  const femaleCount = students.filter((student) => student.gender === "Female").length;
  const courseCount = new Set(students.map((student) => student.course)).size;
  const recentStudents = [...students]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const greeting = new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="page-content">
      <section className="dashboard-welcome">
        <div>
          <div className="eyebrow"><Sparkles size={14} /> ACADEMIC ADMINISTRATION</div>
          <h2>{greeting}, Administrator</h2>
          <p>Here is what's happening with your student records today.</p>
        </div>
        <button className="btn-primary" onClick={() => onNavigate("Students")}>
          <Users size={17} /> Manage students <ArrowUpRight size={16} />
        </button>
      </section>

      <section className="stats-grid">
        <StatCard title="Total students" value={students.length} description="Registered in the system" icon={Users} color="blue" />
        <StatCard title="Male students" value={maleCount} description="Student registrations" icon={UserRound} color="violet" />
        <StatCard title="Female students" value={femaleCount} description="Student registrations" icon={GraduationCap} color="teal" />
        <StatCard title="Active courses" value={courseCount} description="Courses represented" icon={BookOpen} color="amber" />
      </section>

      <section className="dashboard-grid">
        <div className="content-card recent-card">
          <div className="section-heading">
            <div>
              <h3>Recent registrations</h3>
              <p>The latest students added to EduManage.</p>
            </div>
            <button className="text-link" onClick={() => onNavigate("Students")}>View directory <ArrowRight size={15} /></button>
          </div>

          {recentStudents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><Users size={25} /></div>
              <h3>No students yet</h3>
              <p>Your newest registrations will appear here.</p>
              <button className="btn-primary" onClick={() => onNavigate("Students")}><UserPlus size={16} /> Add first student</button>
            </div>
          ) : (
            <div className="recent-list">
              {recentStudents.map((student) => (
                <div className="recent-student" key={student.id}>
                  <div className="student-profile">
                    <div className="student-avatar">{student.fullName.charAt(0).toUpperCase()}</div>
                    <div className="student-identity">
                      <strong>{student.fullName}</strong>
                      <span>{student.studentId} <i>·</i> {student.email}</span>
                    </div>
                  </div>
                  <span className="recent-course">{student.course}</span>
                  <span className="recent-date"><CalendarDays size={13} />{new Date(student.createdAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="content-card insight-card">
          <div className="insight-icon"><GraduationCap size={21} /></div>
          <span className="insight-label">STUDENT OVERVIEW</span>
          <h3>Your academic records, at a glance.</h3>
          <p>Use the student directory to keep personal details, course information and contact records up to date.</p>
          <div className="insight-metric">
            <div><span>Students registered</span><strong>{students.length}</strong></div>
            <div><span>Courses represented</span><strong>{courseCount}</strong></div>
          </div>
          <button className="insight-link" onClick={() => onNavigate("Students")}>Open student directory <ArrowRight size={15} /></button>
        </aside>
      </section>
    </div>
  );
};

export default Dashboard;
