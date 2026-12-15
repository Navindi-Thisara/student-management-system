import { useEffect, useMemo, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";

import type { Student, StudentFormData } from "./types/Student";

import {
  getStudents,
  createStudent,
  updateStudent as updateStudentApi,
  deleteStudent as deleteStudentApi,
} from "./services/studentService";

import "./App.css";

const THEME_KEY = "edumanage_theme";
const SIDEBAR_KEY = "edumanage_sidebar_collapsed";

type Theme = "light" | "dark";
type Page = "Dashboard" | "Students";

const getPageFromPath = (): Page => {
  const path = window.location.pathname.toLowerCase();

  if (path === "/students") {
    return "Students";
  }

  return "Dashboard";
};

const App = () => {
  const [activePage, setActivePage] = useState<Page>(getPageFromPath);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    () => localStorage.getItem(SIDEBAR_KEY) === "true"
  );

  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(THEME_KEY) as Theme) || "light"
  );

  const [globalSearch, setGlobalSearch] = useState("");

  // Student records from the backend.
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // Load students from MySQL through the Express API.
  const loadStudents = async () => {
    try {
      setApiError("");

      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error("Unable to load students:", error);

      setApiError(
        error instanceof Error
          ? error.message
          : "Unable to connect to the student database."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadStudents();
  }, []);

  // Handle browser Back and Forward navigation.
  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath());
      setGlobalSearch("");
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Navigate between application pages.
  const navigateToPage = (page: string) => {
    const validPage: Page =
      page === "Students" ? "Students" : "Dashboard";

    const newPath =
      validPage === "Students" ? "/students" : "/dashboard";

    if (window.location.pathname !== newPath) {
      window.history.pushState({}, "", newPath);
    }

    setActivePage(validPage);
    setGlobalSearch("");
    setIsSidebarOpen(false);
  };

  // Save theme preference.
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Save sidebar preference.
  useEffect(() => {
    localStorage.setItem(
      SIDEBAR_KEY,
      String(isSidebarCollapsed)
    );
  }, [isSidebarCollapsed]);

  const recentStudents = useMemo(
    () =>
      [...students]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        )
        .slice(0, 5),
    [students]
  );

  // Register a student through the API.
  const addStudent = async (data: StudentFormData) => {
    const newStudent = await createStudent(data);

    setStudents((previous) => [
      newStudent,
      ...previous,
    ]);
  };

  // Update an existing student through the API.
  const updateStudent = async (
    id: number,
    data: StudentFormData
  ) => {
    const updatedStudent = await updateStudentApi(id, data);

    setStudents((previous) =>
      previous.map((student) =>
        student.id === id ? updatedStudent : student
      )
    );
  };

  // Delete a student through the API.
  const deleteStudent = async (id: number) => {
    await deleteStudentApi(id);

    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );
  };

  // Global search navigates to Students.
  const handleGlobalSearch = (value: string) => {
    setGlobalSearch(value);

    if (value.trim() && activePage !== "Students") {
      if (window.location.pathname !== "/students") {
        window.history.pushState({}, "", "/students");
      }

      setActivePage("Students");
    }
  };

  return (
    <div className="app-container" data-theme={theme}>
      <Sidebar
        activePage={activePage}
        setActivePage={navigateToPage}
        isOpen={isSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onClose={() => setIsSidebarOpen(false)}
        onToggleCollapse={() =>
          setIsSidebarCollapsed((value) => !value)
        }
      />

      <main
        className={`main-content ${
          isSidebarCollapsed ? "sidebar-collapsed" : ""
        }`}
      >
        <Header
          activePage={activePage}
          onMenuClick={() => {
            if (
              window.matchMedia("(max-width: 760px)").matches
            ) {
              setIsSidebarOpen((open) => !open);
            } else {
              setIsSidebarCollapsed(
                (collapsed) => !collapsed
              );
            }
          }}
          theme={theme}
          onToggleTheme={() =>
            setTheme((value) =>
              value === "light" ? "dark" : "light"
            )
          }
          searchValue={globalSearch}
          onSearchChange={handleGlobalSearch}
          recentStudents={recentStudents}
          totalStudents={students.length}
        />

        {apiError && (
          <div className="api-error-message" role="alert">
            <span>{apiError}</span>

            <button onClick={() => void loadStudents()}>
              Retry
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="page-content">
            <p>Loading student records...</p>
          </div>
        ) : activePage === "Dashboard" ? (
          <Dashboard
            students={students}
            onNavigate={navigateToPage}
          />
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
          © {new Date().getFullYear()} EduManage{" "}
          <span>·</span> Student Management System
        </footer>
      </main>
    </div>
  );
};

export default App;
