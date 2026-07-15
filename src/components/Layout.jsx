import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "../styles/app-shell.css";

function Layout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-panel">
        <Navbar />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}

export default Layout;