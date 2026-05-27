function handleLogin() {
  var id = document.getElementById('studentId').value;
  var pass = document.getElementById('password').value;
  if (id === '' || pass === '') {
    alert('Please enter your Student ID and password.');
  } else {
    alert('Login successful! Welcome, ' + id);
  }
}

function handleLeave() {
  alert('Leave application submitted successfully!');
}
