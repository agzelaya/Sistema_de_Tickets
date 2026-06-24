import './App.css';

function App() {
  return (
    <div className="App">
      <aside className="sidebar">
        <div className="brand">My Tickets</div>
        <nav>
          <button className="nav-item active">Dashboard</button>
          <button className="nav-item">Tickets</button>
          <button className="nav-item">Usuarios</button>
          <button className="nav-item">Ajustes</button>
        </nav>
      </aside>

      <main className="content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-btn">☰</button>
            <span className="topbar-title">Dashboard</span>
          </div>
        </header>

        <section className="hero" />

        <section className="report-card">
          <div className="report-card-header">
            <h1>Reportar problema</h1>
          </div>
          <textarea
            className="report-input"
            placeholder="PRUEBA DESDE EL APP."
            rows={6}
          />
          <div className="report-actions">
            <button className="submit-btn">Enviar reporte</button>
            <button className="ok-btn">OK</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
