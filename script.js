document.addEventListener('DOMContentLoaded', function () {
  // Step 1: Get the form and feedback elements
  const form = document.getElementById('registration-form');
  const feedbackDiv = document.getElementById('form-feedback');

  // Step 2: Add event listener for form submission
  form.addEventListener('submit', function (event) {
    // Prevent the form from submitting normally
    event.preventDefault();

    // Step 3: Get and trim input values
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // Step 4: Initialize validation variables
    let isValid = true;
    let messages = [];

    // Step 5: Username validation (at least 3 characters)
    if (username.length < 3) {
      isValid = false;
      messages.push('❌ Username must be at least 3 characters long');
    }

    // Step 6: Email validation (must contain @ and .)
    if (!email.includes('@') || !email.includes('.')) {
      isValid = false;
      messages.push('❌ Email must contain both "@" and "."');
    }

    // Step 7: Password validation (at least 8 characters)
    if (password.length < 8) {
      isValid = false;
      messages.push('❌ Password must be at least 8 characters long');
    }

    // Step 8: Display feedback
    feedbackDiv.style.display = 'block';

    if (isValid) {
      // Success case
      feedbackDiv.textContent = '✅ Registration successful!';
      feedbackDiv.style.color = '#28a745';
      feedbackDiv.className = 'feedback success';

      // Optional: Reset form after successful registration
      form.reset();
    } else {
      // Error case
      feedbackDiv.innerHTML = messages.join('<br>');
      feedbackDiv.style.color = '#dc3545';
      feedbackDiv.className = 'feedback error';
    }
  });
});
