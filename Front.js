// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
    'use strict'

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }

            form.classList.add('was-validated')
        }, false)
    })
})()



const nameEL = document.getElementById("namee");
const ageEL = document.getElementById("age");
const useEL = document.getElementById("usem");
const btnnEL = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const userTableBody = document.getElementById("userTableBody");
const    userForm = document.getElementById("userForm");

let currentEditIndex = -1;
let deleteIndex = -1; // ← جديد

let users = JSON.parse(localStorage.getItem("users")) || [];

function displayUsers() {
    if (!userTableBody) return;
    userTableBody.innerHTML = "";

    users.forEach((user, index) => {
        let newRow = `
        <tr>
            <td>${index + 1}</td>    
            <td>${user.name}</td>   
            <td>${user.age}</td>  
            <td>${user.email}</td>  
            <td>
                <button type="button" class="btn  btn-sm btn-edit" data-index="${index}">Edit</button>
                <button type="button" class="btn  btn-sm btn-delete" data-index="${index}">Delete</button>
            </td>
        </tr>`;
        userTableBody.innerHTML += newRow;
    });
}

displayUsers();

function resetForm() {
    nameEL.value = "";
    ageEL.value = "";
    useEL.value = "";
    document.getElementById("invalidCheck").checked = false;

    currentEditIndex = -1;
    btnnEL.textContent = "Create User";
    cancelBtn.style.display = "none";

    userForm.classList.remove("was-validated");
}

function fillFormForEdit(index) {
    let user = users[index];
    nameEL.value = user.name;
    ageEL.value = user.age;
    useEL.value = user.email;
    document.getElementById("invalidCheck").checked = true;

    currentEditIndex = index;
    btnnEL.textContent = "Update User";
    cancelBtn.style.display = "inline-block";
}

// ← جديد: دوال المودال
function showDeleteModal(index) {
    deleteIndex = index;
    let modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function hideDeleteModal() {
    let modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    if (modal) modal.hide();
    deleteIndex = -1;
}

function confirmDelete() {
    if (deleteIndex !== -1) {
        users.splice(deleteIndex, 1);
        localStorage.setItem("users", JSON.stringify(users));
        displayUsers();

        if (currentEditIndex == deleteIndex) {
            resetForm();
        }
        hideDeleteModal();
    }
}

if (btnnEL) {
    btnnEL.onclick = function (e) {
        e.preventDefault();

        if (!userForm.checkValidity()) {
            userForm.classList.add("was-validated");
            return;
        }

        let namew = nameEL.value.trim();
        let age = ageEL.value.trim();
        let emm = useEL.value.trim();

        if (namew !== "" && age !== "" && emm !== "") {
            if (currentEditIndex === -1) {
                let newUser = {
                    name: namew,
                    age: age,
                    email: emm
                };
                users.push(newUser);
            } else {
                users[currentEditIndex] = {
                    name: namew,
                    age: age,
                    email: emm
                };
            }

            localStorage.setItem("users", JSON.stringify(users));
            displayUsers();
            resetForm();
            // Swal.fire({
            //     toast: true,
            //     position: "top-end",
            //     showConfirmButton: false,
            //     timer: 2000,
            //     timerProgressBar: true,
            //     icon: "success",
            //     title: "User created successfully!"
            // });

Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 1500
});

        }
    };
}

if (cancelBtn) {
    cancelBtn.onclick = function () {
        resetForm();
    };
}

if (userTableBody) {
    userTableBody.addEventListener("click", function (e) {
        if (e.target.classList.contains("btn-delete")) {
            let index = e.target.getAttribute("data-index");
            showDeleteModal(index); // ← جديد: فتح المودال
        }

        if (e.target.classList.contains("btn-edit")) {
            let index = e.target.getAttribute("data-index");
            fillFormForEdit(index);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

// ← جديد: أحداث أزرار المودال
document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);
document.getElementById('cancelDeleteBtn').addEventListener('click', hideDeleteModal);

