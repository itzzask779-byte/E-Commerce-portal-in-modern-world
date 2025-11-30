// Wishlist functionality
function addToWishlist(item) {
  const list = document.getElementById("wishlist-items");
  const li = document.createElement("li");
  li.textContent = item;
  list.appendChild(li);
  alert(item + " added to wishlist!");
}

// Review functionality
function addReview() {
  const text = document.getElementById("reviewText").value.trim();
  if (text === "") {
    alert("Please write a review before submitting!");
    return;
  }
  const list = document.getElementById("reviewList");
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
  document.getElementById("reviewText").value = "";
}

// Login validation
function validateLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (email === "" || password === "") {
    alert("Please fill in all fields!");
    return false;
  }
  alert("Login successful!");
  return false;
}

// Registration validation
function validateRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPassword").value.trim();
  const confirm = document.getElementById("regConfirm").value.trim();

  if (!name || !email || !pass || !confirm) {
    alert("All fields are required!");
    return false;
  }
  if (pass !== confirm) {
    alert("Passwords do not match!");
    return false;
  }
  alert("Registration successful!");
  return false;
}
