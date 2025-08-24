document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let valid = true;

  // Full Name
  const fullname = document.getElementById("fullname").value.trim();
  if (!/^[A-Za-z ]{4,}$/.test(fullname)) {
    document.getElementById("fullnameError").innerText = "Only alphabets, min 4 chars.";
    valid = false;
  } else {
    document.getElementById("fullnameError").innerText = "";
  }

  // Email (kpriet only)
  const email = document.getElementById("email").value.trim();
  if (!/^[a-zA-Z0-9._%+-]+@kpriet\.ac\.in$/.test(email)) {
    document.getElementById("emailError").innerText = "Enter valid KPRIET email.";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Phone
  const phone = document.getElementById("phone").value.trim();
  if (!/^(\+91[-]?)?[6-9]\d{9}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Enter valid phone (9876543210 or +91-9876543210).";
    valid = false;
  } else {
    document.getElementById("phoneError").innerText = "";
  }

  // Zip Code
  const zipcode = document.getElementById("zipcode").value.trim();
  if (!/^\d{6}$/.test(zipcode)) {
    document.getElementById("zipcodeError").innerText = "Must be 6 digits.";
    valid = false;
  } else {
    document.getElementById("zipcodeError").innerText = "";
  }

  // DOB - must be 18+
  const dob = document.getElementById("dob").value;
  if (dob) {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    if (age < 18) {
      document.getElementById("dobError").innerText = "Age must be at least 18.";
      valid = false;
    } else {
      document.getElementById("dobError").innerText = "";
    }
  } else {
    document.getElementById("dobError").innerText = "Enter valid DOB.";
    valid = false;
  }

  // Address
  const address = document.getElementById("address").value.trim();
  if (address.length < 5) {
    document.getElementById("addressError").innerText = "Enter valid street address.";
    valid = false;
  } else {
    document.getElementById("addressError").innerText = "";
  }

  // Year of Study
  const year = document.getElementById("year").value;
  if (year === "") {
    document.getElementById("yearError").innerText = "Select year of study.";
    valid = false;
  } else {
    document.getElementById("yearError").innerText = "";
  }

  // Password
  const password = document.getElementById("password").value;
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)) {
    document.getElementById("passwordError").innerText = "Min 8 chars, upper, lower, digit, special.";
    valid = false;
  } else {
    document.getElementById("passwordError").innerText = "";
  }

  // Confirm Password
  const confirmPassword = document.getElementById("confirmPassword").value;
  if (confirmPassword !== password) {
    document.getElementById("confirmPasswordError").innerText = "Passwords do not match.";
    valid = false;
  } else {
    document.getElementById("confirmPasswordError").innerText = "";
  }

  // Final Submit
  if (valid) {
    alert("Registration Successful!");
    this.submit();
  }
});
