function logAction(action, userId) {
  db.collection("logs").add({
    action: action,
    userId: userId,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(() => console.log("Log saved:", action))
  .catch(err => console.error("Log error:", err));
}
