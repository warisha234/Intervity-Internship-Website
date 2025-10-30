const usersKey = 'internova_users_v2';
function loadUsers(){return JSON.parse(localStorage.getItem(usersKey)||'[]');}
function saveUsers(u){localStorage.setItem(usersKey,JSON.stringify(u));}

// SIGNUP
const signupForm = document.getElementById('signupForm');
if(signupForm){
  signupForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const f = new FormData(e.target);
    if(f.get('password') !== f.get('password2')){alert('Passwords do not match');return}
    const users = loadUsers();
    if(users.find(x=>x.email===f.get('email'))){alert('Account already exists');return}
    users.push({name:f.get('name'),email:f.get('email'),password:f.get('password'),skills:f.get('skills')});
    saveUsers(users);
    alert('Account created successfully!');
    window.location.href = 'login.html';
  });
}

// LOGIN
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const f = new FormData(e.target);
    const users = loadUsers();
    const user = users.find(x=>x.email===f.get('email')&&x.password===f.get('password'));
    if(!user){alert('Invalid credentials');return}
    localStorage.setItem('internova_current',JSON.stringify(user));
    alert('Welcome '+user.name+'!');
    window.location.href = 'index.html';
  });
}

// google