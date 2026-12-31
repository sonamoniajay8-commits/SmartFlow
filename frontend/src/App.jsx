
import { useState, useEffect } from "react";
import { getHealth } from "./api";
import {
  LayoutDashboard,
  GitBranch,
  ClipboardList,
  CheckCircle,
  Users,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Clock,
  CircleAlert,
  Check,
  Menu,
  X,
  Workflow,
  CalendarDays,
  Activity,
  ChevronRight
} from "lucide-react";
import "./App.css";

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [backendMessage, setBackendMessage] = useState("");

  useEffect(() => {
    getHealth()
        .then((data) => {
          setBackendStatus(data.status);
          setBackendMessage(data.message);
        })
        .catch(() => {
          setBackendStatus("Disconnected");
          setBackendMessage("Unable to connect to backend");
        });
  }, []);
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Workflows", icon: GitBranch },
    { name: "My Tasks", icon: ClipboardList },
    { name: "Approvals", icon: CheckCircle },
    { name: "Employees", icon: Users },
    { name: "Analytics", icon: ChartNoAxesCombined },
  ];

  const stats = [
    {
      title: "Total Workflows",
      value: "24",
      change: "+12.5%",
      icon: Workflow,
      color: "purple",
    },
    {
      title: "Active Tasks",
      value: "128",
      change: "+8.2%",
      icon: ClipboardList,
      color: "blue",
    },
    {
      title: "Pending Approvals",
      value: "18",
      change: "-4.3%",
      icon: Clock,
      color: "orange",
    },
    {
      title: "Completed Tasks",
      value: "356",
      change: "+18.6%",
      icon: CheckCircle,
      color: "green",
    },
  ];

  const activities = [
    {
      title: "Purchase Request Approved",
      description: "Rahul Sharma approved a purchase request",
      time: "10 minutes ago",
      icon: Check,
      color: "green",
    },
    {
      title: "New Task Assigned",
      description: "Website redesign assigned to Priya",
      time: "35 minutes ago",
      icon: ClipboardList,
      color: "blue",
    },
    {
      title: "Approval Pending",
      description: "Marketing budget requires your approval",
      time: "1 hour ago",
      icon: Clock,
      color: "orange",
    },
    {
      title: "Workflow Completed",
      description: "Employee onboarding workflow completed",
      time: "2 hours ago",
      icon: CheckCircle,
      color: "purple",
    },
  ];

  const workflows = [
    {
      name: "Employee Onboarding",
      department: "Human Resources",
      progress: 85,
      status: "In Progress",
      color: "purple",
    },
    {
      name: "Purchase Approval",
      department: "Finance",
      progress: 60,
      status: "In Progress",
      color: "blue",
    },
    {
      name: "Leave Management",
      department: "Administration",
      progress: 100,
      status: "Completed",
      color: "green",
    },
  ];

  return (
      <div className="app-container">
        <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
          <div className="brand">
            <div className="brand-icon">
              <Workflow size={25} />
            </div>
            <span>Smart<span className="brand-highlight">Flow</span></span>
            <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="workspace">
            <div className="workspace-icon">S</div>
            <div>
              <h4>SmartFlow Inc.</h4>
              <p>Enterprise Workspace</p>
            </div>
            <ChevronRight size={17} />
          </div>

          <p className="nav-heading">WORKSPACE</p>

          <nav className="navigation">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                  <button
                      key={item.name}
                      className={`nav-item ${activePage === item.name ? "active" : ""}`}
                      onClick={() => {
                        setActivePage(item.name);
                        setSidebarOpen(false);
                      }}
                  >
                    <Icon size={19} />
                    <span>{item.name}</span>
                    {item.name === "Approvals" && (
                        <span className="nav-count">18</span>
                    )}
                  </button>
              );
            })}
          </nav>

          <p className="nav-heading tools-heading">PREFERENCES</p>

          <button
              className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
              onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="sidebar-bottom">
            <div className="help-card">
              <div className="help-icon">
                <CircleAlert size={20} />
              </div>
              <h4>Need help?</h4>
              <p>Visit our help center for support.</p>
              <button onClick={() => alert("SmartFlow Help Center")}>
                Get Support <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="profile">
              <div className="avatar">SA</div>
              <div className="profile-info">
                <h4>Admin User</h4>
                <p>Administrator</p>
              </div>
              <Settings size={18} />
            </div>
          </div>
        </aside>

        {sidebarOpen && (
            <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
        )}

        <main className="main-content">
          <header className="topbar">
            <div className="topbar-left">
              <button className="menu-button" onClick={() => setSidebarOpen(true)}>
                <Menu size={22} />
              </button>
              <div>
                <p className="breadcrumb">Workspace / Overview</p>
                <h2>{activePage}</h2>
              </div>
            </div>

            <div className="backend-status">
  <span
      className={`backend-status-dot ${
          backendStatus === "Running" ? "connected" : "disconnected"
      }`}
  ></span>
              <span>Backend: {backendStatus}</span>
            </div>

            <div className="topbar-right">
              <button className="search-button">
                <Search size={19} />
              </button>
              <button
                  className="notification-button"
                  onClick={() => alert("You have 3 notifications")}
              >
                <Bell size={20} />
                <span></span>
              </button>
              <div className="topbar-avatar">SA</div>
            </div>
          </header>

          <section className="dashboard-content">
            <div className="welcome-section">
              <div>
                <p className="welcome-date">
                  <CalendarDays size={15} /> Wednesday, December 31, 2026
                </p>
                <h1>Welcome back, Admin! 👋</h1>
                <p className="welcome-description">
                  Here's what's happening with your business workflows today.
                </p>
              </div>

              <button className="primary-button" onClick={() => setActivePage("Workflows")}>
                <Plus size={19} /> Create Workflow
              </button>
            </div>

            <div className="stats-grid">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div className="stat-card" key={stat.title}>
                      <div className="stat-top">
                        <div className={`stat-icon ${stat.color}`}>
                          <Icon size={21} />
                        </div>
                        <span className="stat-change">
                      <ArrowUpRight size={14} /> {stat.change}
                    </span>
                      </div>
                      <h2>{stat.value}</h2>
                      <p>{stat.title}</p>
                    </div>
                );
              })}
            </div>

            <div className="content-grid">
              <section className="panel workflow-panel">
                <div className="panel-header">
                  <div>
                    <h3>Active Workflows</h3>
                    <p>Track your ongoing business processes</p>
                  </div>
                  <button className="text-button" onClick={() => setActivePage("Workflows")}>
                    View all <ArrowUpRight size={15} />
                  </button>
                </div>

                <div className="workflow-list">
                  {workflows.map((workflow) => (
                      <div className="workflow-item" key={workflow.name}>
                        <div className="workflow-details">
                          <div className={`workflow-icon ${workflow.color}`}>
                            <GitBranch size={19} />
                          </div>
                          <div className="workflow-name">
                            <h4>{workflow.name}</h4>
                            <p>{workflow.department}</p>
                          </div>
                          <span className={`status ${workflow.color}`}>
                        {workflow.status}
                      </span>
                        </div>

                        <div className="progress-info">
                          <span>Progress</span>
                          <strong>{workflow.progress}%</strong>
                        </div>

                        <div className="progress-track">
                          <div
                              className={`progress-fill ${workflow.color}`}
                              style={{ width: `${workflow.progress}%` }}
                          ></div>
                        </div>
                      </div>
                  ))}
                </div>
              </section>

              <section className="panel activity-panel">
                <div className="panel-header">
                  <div>
                    <h3>Recent Activity</h3>
                    <p>Latest updates from your workspace</p>
                  </div>
                  <button className="more-button" aria-label="More activities">
                    <Activity size={19} />
                  </button>
                </div>

                <div className="activity-list">
                  {activities.map((activity) => {
                    const Icon = activity.icon;

                    return (
                        <div className="activity-item" key={activity.title}>
                          <div className={`activity-icon ${activity.color}`}>
                            <Icon size={17} />
                          </div>
                          <div className="activity-details">
                            <h4>{activity.title}</h4>
                            <p>{activity.description}</p>
                            <span>{activity.time}</span>
                          </div>
                        </div>
                    );
                  })}
                </div>
              </section>
            </div>

            <section className="panel approvals-panel">
              <div className="panel-header">
                <div>
                  <h3>Pending Approvals</h3>
                  <p>Requests waiting for your attention</p>
                </div>
                <button className="text-button" onClick={() => setActivePage("Approvals")}>
                  View all <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="approval-table">
                <div className="approval-row approval-heading">
                  <span>REQUEST</span>
                  <span>REQUESTED BY</span>
                  <span>DATE</span>
                  <span>AMOUNT</span>
                  <span>STATUS</span>
                </div>

                <div className="approval-row">
                  <strong>Office Equipment</strong>
                  <span>Rahul Sharma</span>
                  <span>Dec 31, 2026</span>
                  <strong>₹25,000</strong>
                  <span className="status orange">Pending</span>
                </div>

                <div className="approval-row">
                  <strong>Marketing Budget</strong>
                  <span>Priya Reddy</span>
                  <span>Dec 30, 2026</span>
                  <strong>₹50,000</strong>
                  <span className="status orange">Pending</span>
                </div>

                <div className="approval-row">
                  <strong>Software License</strong>
                  <span>Arjun Kumar</span>
                  <span>Dec 29, 2026</span>
                  <strong>₹12,000</strong>
                  <span className="status orange">Pending</span>
                </div>
              </div>
            </section>

            <footer className="footer">
              <span>© 2026 SmartFlow. All rights reserved.</span>
              <span>Smart business. Smarter workflows.</span>
            </footer>
          </section>
        </main>
      </div>
  );
}

export default App;
