import { useEffect, useRef, useState } from "react";
import {
  Bell, Menu, Search, Sun, Moon, X, GraduationCap,
  ChevronDown, CheckCheck
} from "lucide-react";
import type { Student } from "../types/Student";

interface HeaderProps {
  activePage: string;
  onMenuClick: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  recentStudents: Student[];
  totalStudents: number;
}

const Header = ({
  activePage, onMenuClick, theme, onToggleTheme,
  searchValue, onSearchChange, recentStudents, totalStudents,
}: HeaderProps) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setNotificationsOpen(false);
        setProfileOpen(false);
      }
    };
    const closeProfileOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("mousedown", closeProfileOutside);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("mousedown", closeProfileOutside);
    };
  }, []);

  const formatDate = (date: string) => new Date(date).toLocaleDateString();

  return (
    <header className="header">
      <div className="header-left">
        <button
          className="icon-button menu-toggle"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="header-heading">
          <h1>{activePage === "Students" ? "Student Management" : "Dashboard"}</h1>
          <p>{today}</p>
        </div>
      </div>

      <div className="header-right">
        <div className={`header-search ${searchOpen ? "search-expanded" : ""}`}>
          {searchOpen && (
            <input
              ref={searchRef}
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search name, student ID or email..."
              aria-label="Search students"
            />
          )}
          <button
            className="icon-button"
            onClick={() => {
              if (searchOpen && searchValue) onSearchChange("");
              else setSearchOpen((open) => !open);
            }}
            aria-label={searchOpen ? "Clear search" : "Search students"}
            title="Search students"
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>
        </div>

        <div className="header-popover-wrap">
          <button
            className="icon-button notification-button"
            onClick={() => setNotificationsOpen((open) => !open)}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            title="Notifications"
          >
            <Bell size={19} />
            {recentStudents.length > 0 && <span className="notification-dot" />}
          </button>
          {notificationsOpen && (
            <>
              <button className="popover-dismiss" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)} />
              <div className="notification-panel">
                <div className="popover-heading">
                  <div>
                    <strong>Notifications</strong>
                    <span>{recentStudents.length} recent registration{recentStudents.length === 1 ? "" : "s"}</span>
                  </div>
                  <CheckCheck size={18} />
                </div>
                {recentStudents.length ? recentStudents.slice(0, 4).map((student) => (
                  <div className="notification-item" key={student.id}>
                    <div className="notification-avatar"><GraduationCap size={17} /></div>
                    <div className="notification-copy">
                      <strong>New student registered</strong>
                      <span>{student.fullName} · {student.studentId}</span>
                      <small>{formatDate(student.createdAt)}</small>
                    </div>
                  </div>
                )) : (
                  <div className="notification-empty">
                    <Bell size={24} />
                    <strong>You're all caught up</strong>
                    <span>New student registrations will appear here.</span>
                  </div>
                )}
                <div className="notification-footer">{totalStudents} students registered in total</div>
              </div>
            </>
          )}
        </div>

        <button className="icon-button theme-button" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title="Toggle theme">
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
        </button>

        <div className="profile-wrap" ref={profileRef}>
          <button
            className="profile"
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            aria-expanded={profileOpen}
            aria-label="Open administrator profile"
            title="Administrator profile"
          >
            <span className="profile-avatar">A</span>
            <span className="profile-info">
              <strong>Administrator</strong>
              <span>System Admin</span>
            </span>
            <ChevronDown className={`profile-chevron ${profileOpen ? "profile-chevron-open" : ""}`} size={16} />
          </button>
          {profileOpen && (
            <div className="profile-menu">
              <div className="profile-menu-heading">
                <span className="profile-avatar profile-menu-avatar">A</span>
                <span>
                  <strong>Administrator</strong>
                  <small>System Administrator</small>
                </span>
              </div>
              <div className="profile-menu-details">
                <span>Account type</span>
                <strong>Administrator</strong>
                <span>Application</span>
                <strong>EduManage Student Portal</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
