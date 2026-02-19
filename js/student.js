let currentStudent = null;

auth.onAuthStateChanged(user => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  currentStudent = user;
  loadMyAppointments();
});


// 🔎 SEARCH TEACHER
function searchTeacher() {
  const input = document.getElementById("searchDept").value.trim().toLowerCase();
  const teacherList = document.getElementById("teacherList");

  teacherList.innerHTML = "";

  db.collection("teachers").get().then(snapshot => {

    let found = false;

    snapshot.forEach(doc => {
      const teacher = doc.data();

      if (teacher.department.toLowerCase().includes(input)) {

        found = true;

        teacherList.innerHTML += `
          <div class="card mb-3 shadow-sm">
            <div class="card-body">
              <h5>${teacher.name}</h5>
              <p><strong>Department:</strong> ${teacher.department}</p>
              <p><strong>Subject:</strong> ${teacher.subject}</p>
              <button class="btn btn-success btn-sm"
                onclick="bookAppointment('${doc.id}', '${teacher.name}')">
                Book Appointment
              </button>
            </div>
          </div>
        `;
      }
    });

    if (!found) teacherList.innerHTML = "<p>No teachers found.</p>";

  });
}


// 📌 BOOK APPOINTMENT
function bookAppointment(teacherId, teacherName) {

  const time = prompt("Enter Appointment Time:");
  const purpose = prompt("Enter Purpose:");

  db.collection("appointments").add({
    studentId: currentStudent.uid,
    teacherId: teacherId,
    teacherName: teacherName,
    time: time,
    purpose: purpose,
    status: "pending",
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  }).then(() => {
    alert("Appointment Sent");
  });
}


// 📋 LOAD MY APPOINTMENTS
function loadMyAppointments() {

  const container = document.getElementById("appointmentsList");
  if (!container) return;

  db.collection("appointments")
    .where("studentId", "==", currentStudent.uid)
    .onSnapshot(snapshot => {

      container.innerHTML = "";

      if (snapshot.empty) {
        container.innerHTML = "<p>No appointments yet.</p>";
        return;
      }

      snapshot.forEach(doc => {
        const data = doc.data();

        let color = "warning";
        if (data.status === "approved") color = "success";
        if (data.status === "rejected") color = "danger";

        container.innerHTML += `
          <div class="card mb-2 shadow-sm">
            <div class="card-body">
              <p><strong>Teacher:</strong> ${data.teacherName}</p>
              <p><strong>Time:</strong> ${data.time}</p>
              <p><strong>Purpose:</strong> ${data.purpose}</p>
              <span class="badge bg-${color}">
                ${data.status}
              </span>
            </div>
          </div>
        `;
      });

    });
}

function logout() {
  auth.signOut().then(() => {
    window.location.href = "index.html";
  });
}
