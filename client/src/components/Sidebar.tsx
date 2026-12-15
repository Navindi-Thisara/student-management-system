import { LayoutDashboard, GraduationCap, Users, X, PanelLeftClose, PanelLeftOpen } from "lucide-react";

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

const Sidebar = ({
  activePage, setActivePage, isOpen, isCollapsed, onClose, onToggleCollapse,
}: SidebarProps) => {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
  ];

  const handleNavigation = (page: string) => {
    setActivePage(page);
    onClose();
  };

  return (
    <>
      {isOpen && <button className="sidebar-overlay" onClick={onClose} aria-label="Close navigation overlay" />}
      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""} ${isCollapsed ? "sidebar-collapsed" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon"><GraduationCap size={25} /></div>
          <div className="brand-copy">
            <h2>EduManage</h2>
            <span>Academic Portal</span>
          </div>
          <button className="mobile-close icon-button" onClick={onClose} aria-label="Close navigation"><X size={19} /></button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>
          <nav className="sidebar-nav">
            {menuItems.map(({ name, icon: Icon }) => (
              <button
                key={name}
                className={`nav-item ${activePage === name ? "active" : ""}`}
                onClick={() => handleNavigation(name)}
                title={isCollapsed ? name : undefined}
              >
                <Icon size={19} />
                <span>{name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-footer">
            <div className="sidebar-footer-icon"><GraduationCap size={19} /></div>
            <div className="sidebar-footer-copy">
              <strong>EduManage</strong>
              <p>Student Management</p>
            </div>
          </div>
          <button className="collapse-sidebar-button" onClick={onToggleCollapse} title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"} aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
            {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            <span>{isCollapsed ? "Expand menu" : "Collapse menu"}</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
