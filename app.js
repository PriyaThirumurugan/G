// Preview uploaded image
document.getElementById("reportImg").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      document.getElementById("imgPreview").src = reader.result;
      document.getElementById("imgPreview").style.display = "block";
    };
    reader.readAsDataURL(file);
  }
});

// Fix Continue button logic
btnDoLogin.onclick = async () => {
  const name = document.getElementById("authName").value;
  const phone = document.getElementById("authPhone").value;
  const password = document.getElementById("authPassword").value;
  const email = phone + "@lostfound.com";

  if (!name || !phone || !password) {
    alert("⚠️ Fill all fields!");
    return;
  }

  try {
    let userCred = await signInWithEmailAndPassword(auth, email, password);
    currentUser = { name, phone, uid: userCred.user.uid };
    alert("👋 Welcome back, " + name);
  } catch (err) {
    let userCred = await createUserWithEmailAndPassword(auth, email, password);
    currentUser = { name, phone, uid: userCred.user.uid };
    alert("🎉 Account created for " + name);
  }

  authModal.style.display = "none";
  btnLogin.style.display = "none";
  btnLogout.style.display = "inline-block";
};
