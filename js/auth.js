function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      // ✅ Admin check
      if (email === "admin@gmail.com") {
        window.location.href = "admin.html";
        return;
      }

      // ✅ Fetch user role from Firestore
      db.collection("users").doc(user.uid).get()
        .then((doc) => {

          if (!doc.exists) {
            alert("User record not found!");
            return;
          }

          const data = doc.data();
          const role = data.role;

          if (role === "teacher") {
            window.location.href = "teacher.html";
          } else {
            window.location.href = "student.html";
          }

        })
        .catch((error) => {
          console.error("Error fetching role:", error);
          alert("Something went wrong");
        });

    })
    .catch((error) => {
      alert(error.message);
    });
}


function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      return db.collection("users").doc(user.uid).set({
        name: name,
        email: email,
        role: "student",
        approved: true
      });
    })
    .then(() => {
      alert("Registered successfully");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });
}
