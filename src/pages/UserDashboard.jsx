import {useEffect,useState} from "react";

import API from "../api";

import "./UserDashboard.css";


function UserDashboard(){


const [students,setStudents]=useState([]);




const events=[

{
id:1,
title:"Tech Summit 2026",
date:"12 Feb 2026",
desc:"Explore AI, Cloud Computing and latest technology trends"
},


{
id:2,
title:"Career Guidance Seminar",
date:"20 Feb 2026",
desc:"Learn interview skills, resume building and career paths"
}


];






const getStudents=async()=>{


try{


const res =
await API.get("/registrations");


setStudents(

res.data.registrations || []

);


}

catch(err){

console.log(err);

}


};





useEffect(()=>{

getStudents();

},[]);






return(

<div className="user-page">



{/* NAVBAR */}


<nav className="user-nav">


<div className="logo">

<span>S</span>

SkillSphere

</div>




<div className="links">


<a href="#events">

Events

</a>


<a href="#users">

Users

</a>



<a

className="admin-link"

href="/admin"

>

Admin Panel

</a>


</div>



</nav>







{/* EVENTS */}



<section

className="events-section"

id="events"

>


<h1>

Events

</h1>


<p>

Explore upcoming SkillSphere programs

</p>





<div className="event-grid">



{


events.map(

event=>(



<div

className="event-card"

key={event.id}

>



<h2>

{event.title}

</h2>



<h4>

{event.date}

</h4>



<p>

{event.desc}

</p>




<button>

Register

</button>




</div>



)

)


}



</div>




</section>









{/* USERS */}



<section

className="user-content"

id="users"

>


<h1>

Student Peer Directory

</h1>


<p>

Review skilled registration records

</p>







<div className="student-box">


<h3>

Live Student Registrations ({students.length})

</h3>






{


students.map(

student=>(



<div

className="student-row"

key={student._id}

>



<div className="circle">

{

student.studentName
?.charAt(0)

}

</div>






<div>


<h4>

{student.studentName}

</h4>



<p>

{student.email}

</p>



</div>



</div>




)

)


}




</div>




</section>




</div>


)


}


export default UserDashboard;