import { useState, useEffect } from "react";

export default function App() {
  const [nota, setNota] = useState("");
  const [notas, setNotas] = useState([]);

  useEffect(() => {
    const notasGuardadas = JSON.parse(localStorage.getItem("notas"));
    if (notasGuardadas) setNotas(notasGuardadas);
  }, []);

  useEffect(() => {
    localStorage.setItem("notas", JSON.stringify(notas));
  }, [notas]);

  function agregarNota() {
    if (nota.trim() === "") return;
    setNotas([...notas, nota]);
    setNota("");
  }

  function eliminarNota(index) {
    const nuevasNotas = notas.filter((_, i) => i !== index);
    setNotas(nuevasNotas);
  }

  return (
    <div className="app" data-theme="light">
      <main className="container">
        <header className="header">
          <h1 className="title">Bloc de Notas</h1>
          <p className="subtitle">Crea, guarda y gestiona notas en tu navegador.</p>
        </header>

        <section className="card card--pad form">
          <label className="label" htmlFor="nota-input">Nueva nota</label>
          <div className="controls">
            <input
              id="nota-input"
              className="input"
              type="text"
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="Escribe una nota..."
            />
            <button className="btn btn--primary" onClick={agregarNota}>
              Guardar
            </button>
          </div>
        </section>

                <section className="card card--pad form">
          <label className="label" htmlFor="nota-input">Nueva nota</label>
          <div className="controls">
            <input
              id="nota-input"
              className="input"
              type="text"
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="Escribe una nota..."
            />
            <button className="btn btn--primary" onClick={agregarNota}>
              Guardar
            </button>
          </div>
        </section>


        <section className="list-wrap">
          <ul className="list">
            {notas.map((n, index) => (
              <li className="item card" key={index}>
                <div className="item__content">
                  <p className="item__text">{n}</p>
                </div>
                <div className="item__actions">
                  <button
                    className="btn btn--danger"
                    onClick={() => eliminarNota(index)}
                    aria-label="Eliminar nota"
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {notas.length === 0 && (
            <div className="empty card card--center">
              <p className="muted">No hay notas todavía.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
