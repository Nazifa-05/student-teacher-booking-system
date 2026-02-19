const firebaseConfig = {
  apiKey: "AIzaSyDXfvWWK5tr53RR29t7aftviVsaPHxunwE",
  authDomain: "student-teacher-web-9e638.firebaseapp.com",
  projectId: "student-teacher-web-9e638",
  storageBucket: "student-teacher-web-9e638.firebasestorage.app",
  messagingSenderId: "40634999468",
  appId: "1:40634999468:web:ac8967e5fe132d42417509",
  measurementId: "G-L52W8J9767"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Services
const auth = firebase.auth();
const db = firebase.firestore();