let currentTeacher = null;

auth.onAuthStateChanged(user => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  currentTeacher = user;
  loadAppointments();
});


function loadAppointments() {

  const container = document.getElementById("appointmentsList");

  db.collection("appointments")
    .where("teacherId", "==", currentTeacher.uid)
    .onSnapshot(snapshot => {

      container.innerHTML = "";

      if (snapshot.empty) {
        container.innerHTML = "<p>No requests.</p>";
        return;
      }

      snapshot.forEach(doc => {

        const data = doc.data();

        db.collection("users").doc(data.studentId).get()
          .then(studentDoc => {

            const studentName = studentDoc.exists
              ? studentDoc.data().name
              : "Unknown";

            let color = "warning";
            if (data.status === "approved") color = "success";
            if (data.status === "rejected") color = "danger";

            container.innerHTML += `
              <div class="card mb-3 shadow-sm">
                <div class="card-body">
                  <p><strong>Student:</strong> ${studentName}</p>
                  <p><strong>Time:</strong> ${data.time}</p>
                  <p><strong>Purpose:</strong> ${data.purpose}</p>
                  <span class="badge bg-${color}">
                    ${data.status}
                  </span>
                  ${data.status === "pending" ? `
                    <br><br>
                    <button class="btn btn-success btn-sm me-2"
                      onclick="updateStatus('${doc.id}', 'approved')">
                      Approve
                    </button>
                    <button class="btn btn-danger btn-sm"
                      onclick="updateStatus('${doc.id}', 'rejected')">
                      Reject
                    </button>
                  ` : ""}
                </div>
              </div>
            `;
          });
      });

    });
}


function updateStatus(id, status) {
  db.collection("appointments").doc(id).update({
    status: status
  });
}

function logout() {
  auth.signOut().then(() => {
    window.location.href = "index.html";
  });
}
