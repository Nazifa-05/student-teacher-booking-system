loadStats();

function loadStats() {

  const statsDiv = document.getElementById("stats");

  Promise.all([
    db.collection("teachers").get(),
    db.collection("users").get(),
    db.collection("appointments").get()
  ]).then(([teachers, users, appointments]) => {

    statsDiv.innerHTML = `
      <div class="row text-center mb-4">
        <div class="col">
          <div class="card shadow-sm p-3">
            <h5>${teachers.size}</h5>
            <small>Teachers</small>
          </div>
        </div>
        <div class="col">
          <div class="card shadow-sm p-3">
            <h5>${users.size}</h5>
            <small>Students</small>
          </div>
        </div>
        <div class="col">
          <div class="card shadow-sm p-3">
            <h5>${appointments.size}</h5>
            <small>Appointments</small>
          </div>
        </div>
      </div>
    `;
  });
}
