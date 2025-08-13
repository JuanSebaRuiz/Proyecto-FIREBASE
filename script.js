import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-sP-zkBK64W82_2mM8GDeTZaee_QjlJk",
  authDomain: "proyecto-c8e95.firebaseapp.com",
  databaseURL: "https://proyecto-c8e95-default-rtdb.firebaseio.com/",
  projectId: "proyecto-c8e95",
  storageBucket: "proyecto-c8e95.firebasestorage.app",
  messagingSenderId: "385881717975",
  appId: "1:385881717975:web:ff1e9400565e58bb588492",
  measurementId: "G-ED6FWL15Q6"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Calcular promedio
function calcularPromedio(n1, n2, n3) {
  return ((n1 + n2 + n3) / 3).toFixed(2);
}

// Guardar en Firebase
function guardarNotas(n1, n2, n3, promedio, asignatura) {
  const notasRef = ref(db, "notas");
  const nuevaNota = {
    asignatura: asignatura,
    nota1: n1,
    nota2: n2,
    nota3: n3,
    promedionotas: promedio,
    fecha: new Date().toLocaleString()
  };

  push(notasRef, nuevaNota)
    .then(() => {
      document.getElementById("resultado").textContent =
        `Notas guardadas con promedio: ${promedio}`;
      document.getElementById("resultado").style.color = "blue";
    })
    .catch((error) => {
      document.getElementById("resultado").textContent =
        `Error al guardar: ${error.message}`;
      document.getElementById("resultado").style.color = "red";
    });
}

// Mostrar datos en la tabla
function mostrarNotas() {
  const notasRef = ref(db, "notas");

  onValue(notasRef, function(snapshot) {
    const tabla = document.getElementById("tablaNotas");
    tabla.innerHTML = "";

    if (!snapshot.exists()) {
      tabla.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; color:gray;">
            No hay registros guardados
          </td>
        </tr>
      `;
      return;
    }

    snapshot.forEach(function(childSnapshot) {
      const { asignatura, nota1, nota2, nota3, promedionotas, fecha } = childSnapshot.val();

      const fila = `
        <tr>
          <td>${asignatura}</td>
          <td>${nota1}</td>
          <td>${nota2}</td>
          <td>${nota3}</td>
          <td>${promedionotas}</td>
          <td>${fecha}</td>
        </tr>
      `;

      tabla.innerHTML += fila;
    });
  });
}

// Evento del formulariookhj
document.getElementById("notaForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let n1 = parseFloat(document.getElementById("nota1").value);
  let n2 = parseFloat(document.getElementById("nota2").value);
  let n3 = parseFloat(document.getElementById("nota3").value);
  let asignatura = document.getElementById("asignatura").value;

  let promedio = calcularPromedio(n1, n2, n3);
  guardarNotas(n1, n2, n3, promedio, asignatura);

  e.target.reset();
});

// Iniciar tabla
mostrarNotas();
