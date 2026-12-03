
function showLoginForm() {
  document.querySelector('.sign-up-box').style.display = 'none';
  document.querySelector('.login-box').style.display = 'block';
}


function showSignUpForm() {
  document.querySelector('.login-box').style.display = 'none';
  document.querySelector('.sign-up-box').style.display = 'block';
}


document.querySelector('.login-form').addEventListener('submit', function(event) {
  event.preventDefault(); 

 
  var email = document.getElementById('login-email').value;
  var password = document.getElementById('login-password').value;

  var storedEmail = localStorage.getItem('userEmail');
  var storedPassword = localStorage.getItem('userPassword');

  
  if (email === storedEmail && password === storedPassword) {
      
      window.location.href = 'index.html';  
  } else {
      alert('Invalid login credentials. Please try again.');
  }
});

document.querySelector('.signup-form').addEventListener('submit', function(event) {
  event.preventDefault(); 

 
  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var password = document.getElementById('password').value;

 
  localStorage.setItem('userEmail', email);
  localStorage.setItem('userPassword', password);

  alert('Successfully your account has been created.');

  
  document.querySelector('.signup-form').reset();
});
