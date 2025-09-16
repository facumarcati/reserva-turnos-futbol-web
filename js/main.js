const Reserva = function (cancha, fecha, horario, nombre, dni, telefono) {
  this.cancha = cancha;
  this.fecha = fecha;
  this.horario = horario;
  this.nombre = nombre;
  this.dni = dni;
  this.telefono = telefono;
};

let reservas = [];

function guardarListaReservas() {
  const listaReservasJSON = JSON.stringify(reservas);
  localStorage.setItem("listaReservas", listaReservasJSON);
}

let listaReservas = localStorage.getItem("listaReservas");

if (listaReservas) {
  reservas = JSON.parse(listaReservas);
}

const horariosCanchas = {
  1: [
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
    "21:00 - 22:00",
  ],
  2: [
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
    "21:00 - 22:00",
  ],
  3: [
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
    "21:00 - 22:00",
  ],
  4: [
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
    "21:00 - 22:00",
  ],
};

function mostrarPantallaHorarios(canchaID) {
  const horarios = horariosCanchas[canchaID];

  document.getElementById("section-reserve-field").style.display = "flex";
  document.getElementById("section-field-cards").style.display = "none";

  const horariosCancha = document.getElementById("field-schedule");
  horariosCancha.innerHTML = "";

  try {
    horariosCancha.innerHTML = `
  <div class="field-container">
    <div class="field-info">
      <img class="img-field-schedule" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQUxbfE_Y1AJeUdxbvz8BymPA1NacBOtljLg&s" alt="Cancha ${canchaID}" />
      <div class="field-description">
        <h2 class="field-title">Cancha ${canchaID}</h2>
        <h3 class="field-subtitle">Pasto sintético - Futbol 5</h3>
        <h3 class="field-price">$ 30.000</h3>
      </div>
    </div>
    <div class="date-schedule">
    <div class="container-date"><input class="date-time-picker" id="dtpicker" type="date" /></div>
    <div class="field-horarios" id="horarios-list"></div>
    </div></div>`;

    const dtpicker = document.getElementById("dtpicker");
    const hoy = new Date();
    const yyyy = hoy.getFullYear();
    const mm = String(hoy.getMonth() + 1).padStart(2, "0");
    const dd = String(hoy.getDate()).padStart(2, "0");
    dtpicker.value = `${yyyy}-${mm}-${dd}`;
    dtpicker.min = `${yyyy}-${mm}-${dd}`;
    const diaActual = document.getElementById("dtpicker").value;

    const horariosList = document.getElementById("horarios-list");

    function renderHorarios() {
      horariosList.innerHTML = "";
      const fechaSeleccionada = dtpicker.value;

      horarios.forEach((horario) => {
        const horarioElement = document.createElement("div");
        horarioElement.classList.add("container-horario");
        horarioElement.innerText = horario;

        if (validarReserva(canchaID, fechaSeleccionada, horario)) {
          horarioElement.classList.add("disabled");
        } else {
          horarioElement.addEventListener("click", (e) => {
            e.stopPropagation();

            const dia = document.getElementById("dtpicker").value;
            if (dia < diaActual) {
              Swal.fire({
                icon: "error",
                title: "Fecha no disponible",
                text: "No podés elegir una fecha anterior a hoy.",
                confirmButtonText: "Entendido",
              });

              dtpicker.value = `${yyyy}-${mm}-${dd}`;
              return;
            }
            mostrarFormReserva(canchaID, horario, fechaSeleccionada);
          });
        }

        horariosList.appendChild(horarioElement);
      });
    }

    renderHorarios();

    dtpicker.addEventListener("change", renderHorarios);
  } catch (error) {
    alert("Ocurrió un error al asignar los horarios " + error);
  }
}

function validarReserva(canchaID, fecha, horario) {
  return reservas.some(
    (reserva) =>
      reserva.cancha === canchaID &&
      reserva.fecha === fecha &&
      reserva.horario === horario
  );
}

function mostrarFormReserva(canchaID, horario, dia) {
  document.getElementById("section-reserve-field").style.display = "none";
  document.getElementById("section-form-reserve").style.display = "flex";

  document.getElementById("form-fieldID").value = canchaID;
  document.getElementById("form-hour").value = horario;
  document.getElementById("form-date").value = dia;
}

function mostrarTablaReservas() {
  const tbody = document.querySelector("#table-reserves tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  try {
    reservas.forEach((reserva) => {
      const fila = document.createElement("tr");

      fila.innerHTML = `
        <td>${reserva.cancha}</td>
        <td>${reserva.fecha}</td>
        <td>${reserva.horario}</td>
        <td>${reserva.nombre}</td>
        <td>${reserva.dni}</td>
        <td>${reserva.telefono}</td>`;

      tbody.appendChild(fila);
    });
  } catch (error) {
    console.error(error);
  }
}

function validarCamposForm(dni, telefono) {
  dniStr = String(dni).trim();
  telStr = String(telefono).trim();

  if (dniStr.length < 7 || dniStr.length > 8 || Number(dniStr) < 0) {
    return true;
  }
  if (telStr.length < 10 || Number(telStr) < 0) {
    return true;
  }

  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("section-main-reserves")) {
    mostrarTablaReservas();
  }

  if (document.getElementById("section-main")) {
    document.getElementById("section-reserve-field").style.display = "none";
    document.getElementById("section-form-reserve").style.display = "none";

    const botones = document.querySelectorAll(".btn-reserve");

    botones.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const canchaID = btn.dataset.cancha;

        mostrarPantallaHorarios(canchaID);
      });
    });

    document.getElementById("main-title").addEventListener("click", (e) => {
      e.preventDefault();

      document.getElementById("section-field-cards").style.display = "block";
      document.getElementById("section-reserve-field").style.display = "none";
      document.getElementById("section-form-reserve").style.display = "none";
    });

    document.getElementById("form-reserve").addEventListener("submit", (e) => {
      e.preventDefault();

      const canchaID = document.getElementById("form-fieldID").value;
      const fecha = document.getElementById("form-date").value;
      const horario = document.getElementById("form-hour").value;
      const nombre = document.getElementById("form-name").value;

      const dni = document.getElementById("form-dni").value;
      const telefono = document.getElementById("form-phone").value;

      if (validarCamposForm(dni, telefono)) {
        Swal.fire({
          icon: "error",
          title: "Campos inválidos",
          text: "El DNI debe tener al menos 7 números y el teléfono al menos 10 números. Además, no pueden ser negativos.",
          confirmButtonText: "Entendido",
        });

        return;
      }

      const reserva = new Reserva(
        canchaID,
        fecha,
        horario,
        nombre,
        dni,
        telefono
      );

      reservas.push(reserva);

      guardarListaReservas();

      Swal.fire({
        icon: "success",
        title: "Cancha reservada",
        html: `
      <p><strong>Cancha:</strong> ${canchaID}</p>
      <p><strong>Fecha:</strong> ${fecha}</p>
      <p><strong>Horario:</strong> ${horario}</p>
      <p><strong>Nombre:</strong> ${nombre}</p>
    `,
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#3085d6",
      }).then(() => {
        document.getElementById("form-name").value = "";
        document.getElementById("form-dni").value = "";
        document.getElementById("form-phone").value = "";

        document.getElementById("section-field-cards").style.display = "block";
        document.getElementById("section-reserve-field").style.display = "none";
        document.getElementById("section-form-reserve").style.display = "none";
      });
    });
  }
});
