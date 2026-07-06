const form = document.getElementById("internshipForm");
const tableBody = document.getElementById("tableBody");

let internships = JSON.parse(localStorage.getItem("internships")) || [];

displayInternships();

form.addEventListener("submit", function(e){

    e.preventDefault();

    const internship = {
        company: document.getElementById("company").value,
        role: document.getElementById("role").value,
        status: document.getElementById("status").value,
        date: document.getElementById("date").value
    };

    internships.push(internship);

    saveData();

    displayInternships();

    form.reset();
});

function displayInternships(){

    tableBody.innerHTML="";

    internships.forEach((item,index)=>{

        const row = `
        <tr>
            <td>${item.company}</td>
            <td>${item.role}</td>
            <td>${item.status}</td>
            <td>${item.date}</td>
            <td>
                <button class="delete-btn" onclick="deleteInternship(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

        tableBody.innerHTML += row;

    });

}

function deleteInternship(index){

    internships.splice(index,1);

    saveData();

    displayInternships();

}

function saveData(){

    localStorage.setItem("internships", JSON.stringify(internships));

}
// Save Profile

const saveBtn = document.getElementById("saveProfile");

saveBtn.addEventListener("click",()=>{

    const profile = {

        name:document.getElementById("name").value,

        email:document.getElementById("email").value,

        phone:document.getElementById("phone").value,

        college:document.getElementById("college").value,

        skills:document.getElementById("skills").value

    };

    localStorage.setItem("profile",JSON.stringify(profile));

    alert("Profile Saved!");

});


// Load Profile

const savedProfile = JSON.parse(localStorage.getItem("profile"));

if(savedProfile){

document.getElementById("name").value=savedProfile.name;

document.getElementById("email").value=savedProfile.email;

document.getElementById("phone").value=savedProfile.phone;

document.getElementById("college").value=savedProfile.college;

document.getElementById("skills").value=savedProfile.skills;

}



// Resume Upload

const resumeInput=document.getElementById("resumeFile");

resumeInput.addEventListener("change",()=>{

const file=resumeInput.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(){

localStorage.setItem("resumeName",file.name);

localStorage.setItem("resumeData",reader.result);

alert("Resume Uploaded!");

};

reader.readAsDataURL(file);

});



// Export Resume

document.getElementById("downloadResume").addEventListener("click",()=>{

const data=localStorage.getItem("resumeData");

const fileName=localStorage.getItem("resumeName");

if(!data){

alert("No Resume Uploaded");

return;

}

const a=document.createElement("a");

a.href=data;

a.download=fileName;

a.click();

});