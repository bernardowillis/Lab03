import { useState } from "react";
import "./FormApp.css";

function FormApp() {
  const [formData, setFormData] = useState({
    matricula: "",
    nombre: "",
    apellidos: "",
    edad: "",
    universidad: "",
    carrera: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="form-container">
      <h1>Formulario</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="matricula"
          placeholder="Matrícula"
          value={formData.matricula}
          onChange={handleChange}
        />

        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
        />

        <input
          type="text"
          name="apellidos"
          placeholder="Apellidos"
          value={formData.apellidos}
          onChange={handleChange}
        />

        <input
          type="number"
          name="edad"
          placeholder="Edad"
          value={formData.edad}
          onChange={handleChange}
        />

        <input
          type="text"
          name="universidad"
          placeholder="Universidad"
          value={formData.universidad}
          onChange={handleChange}
        />

        <input
          type="text"
          name="carrera"
          placeholder="Carrera"
          value={formData.carrera}
          onChange={handleChange}
        />

        <button type="submit">Enviar</button>
      </form>

      {submitted && (
        <div>
          <h2>Datos ingresados:</h2>
          <p>Matrícula: {formData.matricula}</p>
          <p>Nombre: {formData.nombre}</p>
          <p>Apellidos: {formData.apellidos}</p>
          <p>Edad: {formData.edad}</p>
          <p>Universidad: {formData.universidad}</p>
          <p>Carrera: {formData.carrera}</p>
        </div>
      )}
    </div>
  );
}

export default FormApp;
