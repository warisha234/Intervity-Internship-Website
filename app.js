 //  internships data
   const internships = [
  {id:1, role:'Frontend', level:'Beginner', duration:'2 months', slots:50, stipend:'Unpaid', desc:'Build UI, work with designs, daily standups, mentor support', skills:['HTML','CSS','JavaScript']},
  {id:2, role:'Backend', level:'Intermediate', duration:'2 months', slots:50, stipend:'Unpaid', desc:'APIs, Node.js or Python, database work, basic auth, testing', skills:['Node','Express','SQL']},
  {id:3, role:'Full-stack', level:'Intermediate', duration:'2 months', slots:50, stipend:'Unpaid', desc:'End-to-end project, deploy to Vercel/Heroku, CI basics', skills:['React','Node','Postgres']},
  {id:4, role:'Content Writing', level:'Beginner', duration:'2 months', slots:50, stipend:'Unpaid (negotiable)', desc:'Write technical and blog content, editing, SEO basics', skills:['Writing','Research','SEO']},
  {id:5, role:'UI/UX', level:'Beginner', duration:'2 months', slots:50, stipend:'Unpaid', desc:'Design flows, Figma tasks, handoff to frontend', skills:['Figma','Prototyping']},
  // short time
  {id:6, role:'Graphics Designer', level:'Beginner', duration:'1.5 months', slots:50, stipend:'Unpaid (portfolio support)', desc:'Create social assets, banners, illustrations; work in Figma/Illustrator', skills:['Figma','Adobe Illustrator','Adobe Photoshop']},
  {id:7, role:'React Developer', level:'Intermediate', duration:'2 months', slots:50, stipend:'Unpaid', desc:'Build SPA components, state management, hooks, API integration', skills:['React','Redux/Context','JavaScript','CSS Modules']},
  {id:8, role:'Mobile Developer (Flutter)', level:'Intermediate', duration:'2 months', slots:50, stipend:'Unpaid', desc:'Build cross-platform UI, state management, basic native integration', skills:['Flutter','Dart','REST APIs']},
  {id:9, role:'QA / Testing', level:'Beginner', duration:'1.5 months', slots:50, stipend:'Unpaid', desc:'Write test cases, manual testing, basic automation with Playwright/Selenium', skills:['Test Cases','Manual Testing','Playwright']},
  {id:10, role:'DevOps (Intro)', level:'Intermediate', duration:'2 months', slots:50, stipend:'Unpaid', desc:'CI/CD pipelines, Docker, simple infra on Heroku/Vercel', skills:['Docker','CI/CD','Basic AWS/GCP']},
  {id:11, role:'Data Analyst / Science (Intro)', level:'Beginner', duration:'2 months', slots:50, stipend:'Unpaid (negotiable)', desc:'Data cleaning, visualization, simple ML experiments', skills:['Python','Pandas','Data Visualization']}
];


    // render internship cards
    function renderInternships(list){
      const container = document.getElementById('internList');
      container.innerHTML = '';
      list.forEach(i=>{
        const col = document.createElement('div'); col.className='col-md-6 col-lg-4';
        col.innerHTML = `
          <div class="card card-intern p-3 h-100">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <h5 class="mb-1">${i.role}</h5>
                <small class="muted">${i.level} • ${i.duration}</small>
              </div>
              <div class="text-end">
                <div class="badge badge-role rounded-pill px-2 py-1">${i.slots} slots</div>
                <div class="muted small mt-2">${i.stipend}</div>
              </div>
            </div>
            <p class="muted mt-3 small">${i.desc}</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <div class="small muted">Skills: ${i.skills.join(', ')}</div>
              <div>
                <button class="btn btn-sm btn-success" onclick="openApply(${i.id})">Apply</button>
              </div>
            </div>
          </div>
        `;
        container.appendChild(col);
      })
    }

    renderInternships(internships);

    document.getElementById('filterRole').addEventListener('change', (e)=>{
      const v = e.target.value;
      if(v==='all') renderInternships(internships);
      else renderInternships(internships.filter(x=>x.role===v));
    });

    function viewDetail(id){
      const i = internships.find(x=>x.id===id);
      document.getElementById('detailTitle').textContent = i.role + ' Internship';
      document.getElementById('detailBody').innerHTML = `
        <p class="muted">${i.desc}</p>
        <ul class="muted"><li>Duration: ${i.duration}</li><li>Level: ${i.level}</li><li>Slots: ${i.slots}</li><li>Stipend: ${i.stipend}</li></ul>
      `;
      const modal = new bootstrap.Modal(document.getElementById('detailModal'));
      modal.show();
      document.getElementById('applyRole').value = i.role;
  
      const sel = document.querySelector('#applyForm select[name=skills]');
      sel.innerHTML = '';
      i.skills.forEach(s=>{const o = document.createElement('option'); o.value=s; o.textContent=s; sel.appendChild(o)});
    }

    function openApply(id){
      viewDetail(id);
      setTimeout(()=>document.querySelector('#applyForm input[name=fullname]').focus(),250);
    }

   
    document.getElementById('openAuth').addEventListener('click', ()=> new bootstrap.Modal(document.getElementById('authModal')).show());
    document.getElementById('ctaSign').addEventListener('click', ()=> new bootstrap.Modal(document.getElementById('authModal')).show());

    document.getElementById('tabSignup').addEventListener('click', ()=>{ document.getElementById('signupForm').classList.remove('d-none'); document.getElementById('loginForm').classList.add('d-none'); document.getElementById('authTitle').textContent='Create account';});
    document.getElementById('tabLogin').addEventListener('click', ()=>{ document.getElementById('signupForm').classList.add('d-none'); document.getElementById('loginForm').classList.remove('d-none'); document.getElementById('authTitle').textContent='Welcome back';});

   
    const usersKey = 'internova_users_v2';
    function loadUsers(){return JSON.parse(localStorage.getItem(usersKey)||'[]');}
    function saveUsers(u){localStorage.setItem(usersKey,JSON.stringify(u));}

   
    document.getElementById('signupForm').addEventListener('submit',(e)=>{
      e.preventDefault();
      const f = new FormData(e.target);
      if(f.get('password') !== f.get('password2')){alert('Passwords do not match');return}
      const users = loadUsers();
      if(users.find(x=>x.email===f.get('email'))){alert('Account with this email exists');return}
      const user = {name:f.get('name'),email:f.get('email'),skills:f.get('skills')};
      users.push(Object.assign({},user,{password:f.get('password')}));
      saveUsers(users);
      alert('Account created — demo mode.');
      e.target.reset();
      var m = bootstrap.Modal.getInstance(document.getElementById('authModal'));
      if(m) m.hide();

     
      if(FORM_ENDPOINT && FORM_ENDPOINT.includes('formspree')){
        const payload = new FormData();
        payload.append('formType','signup');
        payload.append('name',user.name);
        payload.append('email',user.email);
        payload.append('skills',user.skills||'');
        fetch(FORM_ENDPOINT, {method:'POST',body:payload}).then(r=>{ /* no-op */ }).catch(err=>console.warn('Formspree signup notify failed',err));
      }
    });

    
    document.getElementById('loginForm').addEventListener('submit',(e)=>{
      e.preventDefault();
      const f = new FormData(e.target);
      const users = loadUsers();
      const user = users.find(x=>x.email===f.get('email')&&x.password===f.get('password'));
      if(!user){alert('Invalid credentials (demo)');return}
      localStorage.setItem('internova_current',JSON.stringify(user));
      alert('Logged in as '+user.name);
      location.reload();
    });

    
    document.getElementById('applyForm').addEventListener('submit', async (e)=>{
      e.preventDefault();
      const f = new FormData(e.target);
      
      if(FORM_ENDPOINT && FORM_ENDPOINT.includes('formspree')){
        try{
          const resp = await fetch(FORM_ENDPOINT, {method:'POST',body:f});
          if(resp.ok){ alert('Application submitted — we will contact you.'); }
          else{ alert('Submission failed (check Formspree endpoint).'); }
        }catch(err){ console.error(err); alert('Submission error — see console.'); }
      }else{
        
        const entry = {id:Date.now(),role:f.get('role'),name:f.get('fullname'),email:f.get('email'),bio:f.get('bio'),resume:f.get('resume')?f.get('resume').name:null,ts:new Date().toISOString()};
        const apps = JSON.parse(localStorage.getItem('internova_apps_v2')||'[]'); apps.push(entry); localStorage.setItem('internova_apps_v2',JSON.stringify(apps));
        alert('Application saved locally (demo).');
      }
      var m = bootstrap.Modal.getInstance(document.getElementById('detailModal'));
      if(m) m.hide();
      e.target.reset();
    });

    // CONTACT FORM 
    document.getElementById('contactForm').addEventListener('submit', async (e)=>{
      e.preventDefault();
      const f = new FormData(e.target);
      if(FORM_ENDPOINT && FORM_ENDPOINT.includes('formspree')){
        try{
          const r = await fetch(FORM_ENDPOINT, {method:'POST',body:f});
          if(r.ok){ alert('Message sent — thank you!'); e.target.reset(); }
          else{ alert('Failed to send — check FORM_ENDPOINT.'); }
        }catch(err){ console.error(err); alert('Error sending message.'); }
      }else{ alert('FORM_ENDPOINT not configured — replace it in the script with your Formspree URL.'); }
    });

 
    (function(){
      const cur = JSON.parse(localStorage.getItem('internova_current')||'null');
      if(cur){
        const nav = document.querySelector('.navbar-nav');
        const li = document.createElement('li'); li.className='nav-item dropdown ms-3';
        li.innerHTML = `
          <a class="nav-link dropdown-toggle muted" href="#" data-bs-toggle="dropdown">Hi, ${cur.name.split(' ')[0]}</a>
          <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">
            <li><a class="dropdown-item" href="#">Profile</a></li>
            <li><a class="dropdown-item" id="viewApps" href="#">My Applications</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item text-danger" id="logoutBtn" href="#">Logout</a></li>
          </ul>
        `;
        nav.appendChild(li);
        document.getElementById('logoutBtn')?.addEventListener('click',()=>{localStorage.removeItem('internova_current');location.reload();});
        document.getElementById('viewApps')?.addEventListener('click',()=>{ const apps = JSON.parse(localStorage.getItem('internova_apps_v2')||'[]'); alert(JSON.stringify(apps.filter(a=>a.email===cur.email),null,2))});
      }
    })();

    window.addEventListener('keydown',(e)=>{ if(e.key.toLowerCase()==='a' && e.ctrlKey){console.log('ALL_APPLICATIONS:', localStorage.getItem('internova_apps_v2')); alert('Check console for stored applications (demo)');}})

    console.info('DEPLOY NOTES:\n- Replace FORM_ENDPOINT with your Formspree form URL.\n- To receive attachments reliably, configure Formspree to accept files or use a backend that stores uploaded files (S3) and sends an email.\n- Alternative: use EmailJS for sending emails from client-side with your keys.\nExample EmailJS: emailjs.send("service_x","template_y", {name:..., email:...}, "user_abc");');
