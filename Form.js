let users = JSON.parse(localStorage.getItem("users")) || [];
const count = document.getElementById("count");
count.innerHTML = users.length;
// &  adhiyame nammal previously add cheytha usersinte count kanikkan ann ith ivide koduthath.

let user = {
  userName: "",
  userAge: "",
  userPlace: "",
};

function handleChange(event) {
  if (event.target.name === "userAge") {
    user = { ...user, [event.target.name]: Number(event.target.value) };

    // ~ * Its a key:value(event.target.name => which is key (eg: userName)) &(event.target.value => which is value(eg: Princy )).
    // ^ userAgeine stringil alland numberil print avaan ann e ifelse statement koduthe..
    // * In js we have to give the key inside the [];which is [event.target.name]
    // ! oru userine add cheyyan vendi ann e ifelse logic koduthath..
  } else {
    user = { ...user, [event.target.name]: event.target.value };
  }
}

let editIndex = -1;
let editUser = {
  userName: "",
  userAge: "",
  userPlace: "",
};

function handleEditChange(event) {
  if (event.target.name === "userAge") {
    editUser = { ...editUser, [event.target.name]: Number(event.target.value) };
  } else {
    editUser = { ...editUser, [event.target.name]: event.target.value };
  }
}

function handleUpdate(event) {
  event.preventDefault();
  const updatedUsers = users.map((u, index) => {
    if (editIndex === index) {
      return editUser;
    } else {
      return u;
    }
  });
  users = updatedUsers;
  // updated the data present in the "users" so that table will be updated..
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  // updated the data present in localstorage..
  handleViewTable();
}

const userTable = document.getElementById("userTable");
const userForm = document.getElementById("userForm");
const userList = document.getElementById("userList");
const userEdit = document.getElementById("userEdit");
const editForm = document.getElementById("editForm");

function handleViewTable() {
  if (users.length > 0) {
    userList.innerHTML = "";
    userTable.style.display = "block";
    userForm.style.display = "none";
    userEdit.style.display = "none";
    users.map((u, index) => {
      // ! u enn parayunath namuk ororo userineyum temporarily store cheyyan use cheyyuna, nammal create cheytha oru variable ann..index enn parayunath a userinteyum(which inside the "u") index number represent cheyyunu..

      const userRow = document.createElement("tr");

      const userId = document.createElement("td");
      userId.innerHTML = index + 1;

      const userName = document.createElement("td");
      userName.innerHTML = u.userName;

      const userAge = document.createElement("td");
      userAge.innerHTML = u.userAge;

      const userPlace = document.createElement("td");
      userPlace.innerHTML = u.userPlace;

      const userAction = document.createElement("td");
      userAction.setAttribute("class", "d-flex justify-content-between");
      const editBtn = document.createElement("button");
      editBtn.setAttribute("class", "btn btn-primary btn bi-pencil btn-sm");
      function handleEdit() {
        userForm.style.display = "none";
        userEdit.style.display = "block";
        userTable.style.display = "none";
        editUser = u;
        // this is the user to be edited
        editIndex = index;
        // this is the index of the user to be edited..
        editForm[0].value = u.userName;
        editForm[1].value = u.userAge;
        editForm[2].value = u.userPlace;
      }
      // ^ this below 2 lines represent and do the same operation
      editBtn.addEventListener("click", () => handleEdit(u, index));
      // editBtn.onclick=handleEdit;

      const dltBtn = document.createElement("button");
      dltBtn.setAttribute("class", "btn btn-danger btn bi-trash btn-sm");
      function handleDelete(){
        const filterdUsers = users.filter((us,id) => id !== index);
        localStorage.setItem("users", JSON.stringify(filterdUsers));
        users=filterdUsers;
        count.innerHTML = users.length;
        if(users.length !== 0){
          handleViewTable();
        }
        else{
          handleViewForm();
        }
      }
      dltBtn.onclick = handleDelete;

      userAction.appendChild(editBtn);
      userAction.appendChild(dltBtn);
      userRow.appendChild(userId);
      userRow.appendChild(userName);
      userRow.appendChild(userAge);
      userRow.appendChild(userPlace);
      userRow.appendChild(userAction);
      userList.appendChild(userRow);
    });
  } else {
    alert("No Users to Display!!");
  }
}

function handleViewForm() {
  userForm.style.display = "block";
  userEdit.style.display = "none";
  userTable.style.display = "none";
}

function handleSubmit(event) {
  event.preventDefault();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  event.target[0].value = "";
  event.target[1].value = "";
  event.target[2].value = "";
  count.innerHTML = users.length;
}

function handleClearUsers() {
  localStorage.removeItem("users");
  users = [];
  count.innerHTML = users.length;
  handleViewForm();
}
