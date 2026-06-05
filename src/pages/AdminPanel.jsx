import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import UserCard from "../components/UserCard";

import AddUser from "./AddUser";
import ManageUsers from "./ManageUsers";

import API from "../api";

import "./AdminPanel.css";



function AdminPanel({logout}){


const [users,setUsers]=useState([]);

const [tab,setTab]=useState("all");

const [edit,setEdit]=useState(null);




// ======================
// GET USERS
// ======================


const getUsers=async()=>{


try{


const res = await API.get(
"/registrations"
);


setUsers(
res.data.registrations || []
);



}

catch(err){

console.log(err);

}


};





useEffect(()=>{


getUsers();


},[]);






// ======================
// DELETE CARD USER
// ======================


const deleteUser=async(id)=>{


if(!window.confirm("Delete Student?")){

return;

}



try{


await API.delete(
`/users/${id}`
);


}


catch(err){

console.log("Backend delete failed");

}



// UI update

setUsers(

users.filter(
u=>u._id!==id
)

);



};







// ======================
// UPDATE CARD USER
// ======================


const updateUser=async()=>{


try{


await API.put(

`/users/${edit._id}`,

{

name:edit.studentName,

email:edit.email

}

);


}

catch(err){

console.log("backend update failed");

}



setUsers(

users.map(

u=>

u._id===edit._id

?

edit

:

u

)

);


setEdit(null);



};










return(


<div className="admin-page">


<Sidebar

setTab={setTab}

logout={logout}

/>





<div className="content">



<h1>
Student Management Dashboard
</h1>






{/* ADD USER */}


{

tab==="add" &&


<AddUser

refreshUsers={getUsers}

setTab={setTab}

/>

}







{/* MANAGE CRUD */}


{

tab==="update" &&


<ManageUsers

refreshUsers={getUsers}

/>


}








{/* EDIT FORM */}


{

edit &&


<div className="edit-box">


<h2>
Update Student
</h2>


<input

value={edit.studentName}

onChange={
e=>setEdit({
...edit,
studentName:e.target.value
})
}

/>



<input

value={edit.email}

onChange={
e=>setEdit({
...edit,
email:e.target.value
})
}

/>


<button onClick={updateUser}>

Save Update

</button>


</div>


}









{/* ALL USERS */}


{

tab==="all" &&



<div className="cards">


{


users.map(

user=>(


<UserCard

key={user._id}

user={user}

editUser={setEdit}

deleteUser={deleteUser}

/>


)

)


}



</div>


}



</div>


</div>


);


}


export default AdminPanel;