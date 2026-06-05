import {useState} from "react";

import API from "../api";

import "./AddUser.css";



function AddUser({refreshUsers,setTab}){


const [user,setUser]=useState({

name:"",
email:""

});



const createUser=async(e)=>{


e.preventDefault();


try{


if(
user.name.trim()==="" ||
user.email.trim()===""
){

alert("Enter Details");

return;

}



const res =
await API.post(

"/users/create",

{

name:user.name.trim(),

email:user.email.trim()

}

);



alert(
res.data.message
);



setUser({

name:"",

email:""

});



refreshUsers();


setTab("all");



}


catch(error){


console.log(
"CREATE ERROR",
error.response?.data
);



alert(

error.response?.data?.message ||

"Create user failed"

);



}



};





return(

<div className="add-container">


<h2>Create New User</h2>



<form onSubmit={createUser}>


<input

placeholder="Enter Name"

value={user.name}

onChange={

e=>setUser({

...user,

name:e.target.value

})

}

/>



<input

placeholder="Enter Email"

value={user.email}


onChange={

e=>setUser({

...user,

email:e.target.value

})

}

/>




<button type="submit">

Create Account

</button>



</form>



</div>


)


}



export default AddUser;