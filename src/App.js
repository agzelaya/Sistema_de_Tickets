import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas-pro';
import './App.css';

function App() {
  const [comment, setComment] = useState('');
  const appRef = useRef(null);
  const cardRef = useRef(null);

  const sendToRedmine = async (text, imageBlob) => {
    const HOST = "http://192.168.1.105:3000";
    const API_KEY = "a98fc81d673a72d405b25ed7edb68eb653afe3c0";
    const PROJECT_ID = "proyectoexample1";

    try {
      const uploadResponse = await fetch(`${HOST}/uploads.json?key=${API_KEY}&filename=screenshot.png`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
        },
        body: imageBlob,
      });

      if (!uploadResponse.ok) {
        const errorText = await uploadResponse.text();
        console.error("Error subiendo imagen:", errorText);
        throw new Error(`Error subiendo captura. Status: ${uploadResponse.status}`);
      }

      const uploadData = await uploadResponse.json();
      const uploadToken = uploadData.upload.token;

      const xmlPayload = `
      <issue>
        <project_id>${PROJECT_ID}</project_id>
        <tracker_id>1</tracker_id>
        <priority_id>2</priority_id>
        <subject>Reporte de Problema - App</subject>
        <description>${text}</description>
        <uploads type="array">
          <upload>
            <token>${uploadToken}</token>
            <filename>screenshot.png</filename>
            <content_type>image/png</content_type>
          </upload>
        </uploads>
      </issue>
    `.trim();

      const issueResponse = await fetch(`${HOST}/issues.xml?key=${API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/xml',
        },
        body: xmlPayload,
      });

      if (issueResponse.ok) {
        alert("¡Reporte y captura enviados con éxito a Redmine!");
        setComment('');
      } else {
        const errorText = await issueResponse.text();
        console.error("Error creando issue:", errorText);
        alert(`Error de Redmine al crear el issue: ${issueResponse.status}`);
      }
    } catch (err) {
      console.error("Error en la comunicación con Redmine:", err);
      alert("Ocurrió un error al procesar el reporte. Revisa la consola.");
    }
  };

  const handleEnviarReporte = async () => {
    if (!comment.trim()) {
      alert("Por favor escribe un comentario antes de enviar.");
      return;
    }

    try {
      if (cardRef.current) {
        cardRef.current.style.visibility = 'hidden';
      }

      const canvas = await html2canvas(appRef.current, {
        useCORS: true,
        logging: false,
      });


      if (cardRef.current) {
        cardRef.current.style.visibility = 'visible';
      }


      canvas.toBlob(async (blob) => {
        if (!blob) {
          alert("Error generando el screenshot");
          return;
        }

        await sendToRedmine(comment, blob);
      }, 'image/png');


      const imageURL = canvas.toDataURL("image/png");
      const newWindow = window.open();
      if (newWindow) {
        newWindow.document.write(`<img src="${imageURL}" alt="Screenshot" style="max-width:100%; border: 2px solid red;"/>`);
        newWindow.document.title = "Preview de la captura";
      } else {
        alert("El navegador bloqueó la ventana emergente. Dale permisos.");
      }
      // -----------------------------------------
    } catch (error) {
      console.error("Error managing screenshot workflow:", error);
      if (cardRef.current) cardRef.current.style.visibility = 'visible';
    }
  };

  return (
    <div className="App" ref={appRef}>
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

        <section className="report-card" ref={cardRef}>
          <div className="report-card-header">
            <h1>Reportar problema</h1>
          </div>
          <textarea
            className="report-input"
            placeholder="PRUEBA DESDE EL APP."
            rows={6}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <div className="report-actions">
            <button className="submit-btn" onClick={handleEnviarReporte}>
              Enviar reporte
            </button>
            <button className="ok-btn">OK</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;