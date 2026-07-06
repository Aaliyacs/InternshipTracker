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