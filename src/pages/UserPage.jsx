import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import API from "../api";

import "./UsersPage.css";


function UsersPage(){


const [users,setUsers]=useState([]);




const getUsers=async()=>{


try{


const res = await API.get("/registrations");


setUsers(
res.data.registrations || []
);


}

catch(error){

console.log(error);

}


};




useEffect(()=>{


getUsers();


},[]);





return(

<div>


<Navbar/>




<div className="users-page">


<h1>
Student Peer Directory
</h1>


<p>
Review skilled registration records
</p>





<div className="users-box">


<h3>

Live Student Registrations ({users.length})

</h3>




{


users.map(

user=>(



<div

className="user-row"

key={user._id}

>


<div className="user-avatar">


{
user.studentName
?.charAt(0)
?.toUpperCase()
}


</div>



<div>


<h4>

{user.studentName}

</h4>


<p>

{user.email}

</p>



</div>




</div>


)

)


}




</div>




</div>


</div>

)


}


export default UsersPage;