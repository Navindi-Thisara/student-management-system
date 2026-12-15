import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import type { Student, StudentFormData } from "./types/Student";
import "./App.css";

const STUDENTS_KEY = "edumanage_students";
const THEME_KEY = "edumanage_theme";
const SIDEBAR_KEY = "edumanage_sidebar_collapsed";

type Theme = "light" | "dark";

const App = () => {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    () => localStorage.getItem(SIDEBAR_KEY) === "true"
  );
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(THEME_KEY) as Theme) || "light"
  );
  const [globalSearch, setGlobalSearch] = useState("");

  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const saved = localStorage.getItem(STUDENTS_KEY);
      if (!saved) return [];
      const parsed: unknown = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed as Student[] : [];
    } catch (error) {
      console.error("Unable to load student records:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(SIDEBAR_KEY, String(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  const recentStudents = useMemo(
    () => [...students]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5),
    [students]
  );

  const addStudent = (data: StudentFormData) => {
    const newStudent: Student = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setStudents((previous) => [newStudent, ...previous]);
  };

  const updateStudent = (id: string, data: StudentFormData) => {
    setStudents((previous) => previous.map((student) =>
      student.id === id ? { ...student, ...data } : student
    ));
  };

  const deleteStudent = (id: string) => {
    setStudents((previous) => previous.filter((student) => student.id !== id));
  };

  const handleGlobalSearch = (value: string) => {
    setGlobalSearch(value);
    if (value.trim()) setActivePage("Students");
  };

  return (
    <div className="app-container" data-theme={theme}>
      <Sidebar
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          setGlobalSearch("");
        }}
        isOpen={isSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onClose={() => setIsSidebarOpen(false)}
        onToggleCollapse={() => setIsSidebarCollapsed((value) => !value)}
      />

      <main className={`main-content ${isSidebarCollapsed ? "sidebar-collapsed" : ""}`}>
        <Header
          activePage={activePage}
          onMenuClick={() => {
            if (window.matchMedia("(max-width: 760px)").matches) {
              setIsSidebarOpen((open) => !open);
            } else {
              setIsSidebarCollapsed((collapsed) => !collapsed);
            }
          }}
          theme={theme}
          onToggleTheme={() => setTheme((value) => value === "light" ? "dark" : "light")}
          searchValue={globalSearch}
          onSearchChange={handleGlobalSearch}
          recentStudents={recentStudents}
          totalStudents={students.length}
        />

        {activePage === "Dashboard" ? (
          <Dashboard students={students} onNavigate={setActivePage} />
        ) : (
          <Students
            students={students}
            onAdd={addStudent}
            onUpdate={updateStudent}
            onDelete={deleteStudent}
            initialSearch={globalSearch}
          />
        )}

        <footer className="app-footer">
          © {new Date().getFullYear()} EduManage <span>·</span> Student Management System
        </footer>
      </main>
    </div>
  );
};

export default App;
