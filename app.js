document.getElementById('loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = document.getElementById('message');
  message.textContent = 'Login API is a starter endpoint. Configure users and authentication before using this on a live site.';
  // Once API auth is configured, replace this message with a POST to /api/login.
});
