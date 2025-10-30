const form = document.getElementById("resume");
const preview = document.getElementById("resume-preview");
const linkContainer = document.getElementById("link-container");
const downloadBtn = document.getElementById("download");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    fathername: document.getElementById("fathername").value,
    cnic: document.getElementById("cnic").value,
    dob: document.getElementById("dob").value,
    status: document.getElementById("status").value,
    nationality: document.getElementById("nationality").value,
    address: document.getElementById("address").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    objective: document.getElementById("objective").value,
    education: document.getElementById("education").value,
    skills: document.getElementById("skills").value,
    Experince: document.getElementById("Experince").value,
    languages: document.getElementById("languages").value
  };

preview.innerHTML = `
  <div class="resume-container">
    <div class="resume-header">
      <h1>${data.name}</h1>
      <p><b>Email:</b> ${data.email} | <b>Phone:</b> ${data.phone}</p>
      <p><b>Address:</b> ${data.address}</p>
    </div>

    <hr>

    <div class="resume-section">
      <h2>Objective 💫</h2>
      <p>${data.objective}</p>
    </div>

    <div class="resume-section">
      <h2>Education 🎓</h2>
      <p>${data.education}</p>
    </div>

    <div class="resume-section">
      <h2>Skills 🌟</h2>
      <p>${data.skills}</p>
    </div>

    <div class="resume-section">
      <h2>Experience ⭐</h2>
      <p>${data.Experince}</p>
    </div>

    <div class="resume-section">
      <h2>Languages 💫</h2>
      <p>${data.languages}</p>
    </div>

    <div class="resume-section personal-info">
      <h2>Personal Information 🌿</h2>
      <p><b>Father's Name:</b> ${data.fathername}</p>
      <p><b>CNIC:</b> ${data.cnic}</p>
      <p><b>Date of Birth:</b> ${data.dob}</p>
      <p><b>Marital Status:</b> ${data.status}</p>
      <p><b>Nationality:</b> ${data.nationality}</p>
    </div>
  </div>
`;


  preview.style.display = "block"; 
  linkContainer.style.display = "block";
});

downloadBtn.addEventListener("click", () => {
  const element = document.getElementById("resume-preview");
  if (element.innerHTML.trim() === "") {
    alert("Please generate the resume first!");
    return;
  }

  const options = {
    margin: 0.5,
    filename: `${document.getElementById("name").value || "My"}_Resume.pdf`,
    image: { type: 'jpeg', quality: 1 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().from(element).set(options).save();
});
