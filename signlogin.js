const usersKey = 'internova_users_v2';
function loadUsers(){return JSON.parse(localStorage.getItem(usersKey)||'[]');}
function saveUsers(u){localStorage.setItem(usersKey,JSON.stringify(u));}

// SIGNUP
const signupForm = document.getElementById('signupForm');

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);

    // Password check
    if (f.get('password') !== f.get('password2')) {
      Swal.fire({
        icon: 'error',
        title: 'Oops!',
        text: 'Passwords do not match',
        confirmButtonColor: '#3085d6'
      });
      return;
    }

    // Check existing users
    const users = loadUsers();
    if (users.find(x => x.email === f.get('email'))) {
      Swal.fire({
        icon: 'warning',
        title: 'Account Exists',
        text: 'This email is already registered',
        confirmButtonColor: '#f44336'
      });
      return;
    }

  
    users.push({
      name: f.get('name'),
      email: f.get('email'),
      password: f.get('password'),
      skills: f.get('skills')
    });

    saveUsers(users);

    Swal.fire({
      icon: 'success',
      title: 'Success!',
      text: 'Account created successfully!',
      confirmButtonColor: '#4caf50'
    }).then(() => {
      window.location.href = 'login.html';
    });
  });
}


// LOGIN
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const f = new FormData(e.target);
    const users = loadUsers();

    const user = users.find(
      x => x.email === f.get('email') && x.password === f.get('password')
    );

    // Invalid Login
    if (!user) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Credentials',
        text: 'Email or password is incorrect',
        confirmButtonColor: '#d33'
      });
      return;
    }

    // Login Success
    localStorage.setItem('internova_current', JSON.stringify(user));

    Swal.fire({
      icon: 'success',
      title: 'Welcome ' + user.name + '!',
      text: 'Login successful',
      confirmButtonColor: '#4caf50'
    }).then(() => {
      window.location.href = 'index.html';
    });

  });
}

