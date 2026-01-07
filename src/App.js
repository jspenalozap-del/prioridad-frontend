import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000";

export default function App() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    tipo: "CONSULTA",
    prioridad_manual: 3,
    usuario: "",
    descripcion: "",
  });

  // Warm-up: despertar el backend al cargar la página
  useEffect(() => {
    fetch(`${API_URL}/health`).catch(() => {});
  }, []);

  async function cargarSolicitudes() {
    try {
      const res = await axios.get(`${API_URL}/solicitudes`, { timeout: 60000 });
      setSolicitudes(res.data);
    } catch (err) {
      console.error("Error cargando datos:", err);
    }
  }

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(
        `${API_URL}/solicitudes`,
        {
          ...form,
          prioridad_manual: Number(form.prioridad_manual),
        },
        { timeout: 60000 }
      );
      setForm({ tipo: "CONSULTA", prioridad_manual: 3, usuario: "", descripcion: "" });
      await cargarSolicitudes();
      alert("¡Solicitud creada!");
    } catch (err) {
      console.error(err);
      alert("No se pudo crear la solicitud. El servidor puede estar iniciando. Intenta de nuevo en unos segundos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎯 Motor de Priorización</h1>
      </header>

      <div className="container">
        <div className="card">
          <h2>Nueva Solicitud</h2>
          <form onSubmit={onSubmit}>
            <label>Tipo</label>
            <select name="tipo" value={form.tipo} onChange={onChange}>
              <option value="CONSULTA">CONSULTA</option>
              <option value="INCIDENTE">INCIDENTE</option>
              <option value="REQUERIMIENTO">REQUERIMIENTO</option>
            </select>

            <label>Prioridad Manual (1-5)</label>
            <input type="number" name="prioridad_manual" min="1" max="5" value={form.prioridad_manual} onChange={onChange} required />

            <label>Usuario</label>
            <input type="text" name="usuario" value={form.usuario} onChange={onChange} required />

            <label>Descripción</label>
            <textarea name="descripcion" value={form.descripcion} onChange={onChange} rows="3" />

            <button type="submit" disabled={loading}>
              {loading ? "Guardando..." : "Enviar Solicitud"}
            </button>
          </form>
        </div>

        <div className="card">
          <h2>Orden de Atención</h2>
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Usuario</th>
                <th>Manual</th>
                <th>Calculada</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((s) => (
                <tr key={s.id}>
                  <td>{s.tipo}</td>
                  <td>{s.usuario}</td>
                  <td>{s.prioridad_manual}</td>
                  <td style={{ fontWeight: "bold", color: "#2563eb" }}>{s.prioridad_calculada}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}