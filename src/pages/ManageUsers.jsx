import { useState } from "react";

import API from "../api";

import "./ManageUsers.css";


function ManageUsers({refreshUsers}){


const [email,setEmail]=useState("");


const [student,setStudent]=useState({

name:"",
email:""

});





// =====================
// SEARCH BY EMAIL
// =====================

const getByEmail = async()=>{


try{


const res = await API.get(
"/registrations"
);



const foundStudent =

res.data.registrations.find(

student => student.email === email

);



if(!foundStudent){

alert("Student not found");

return;

}



setStudent({

name:
foundStudent.studentName ||
foundStudent.name,

email:
foundStudent.email

});



alert("Student Found");


}


catch(error){


alert("Search failed");


}


};







// =====================
// UPDATE BY EMAIL
// =====================


const updateByEmail = async()=>{


try{


await API.put(

`/users/email/${email}`,

{

name:student.name,

email:student.email

}

);



alert(
"Student Updated Successfully"
);



refreshUsers();



}


catch(error){



alert(

"Update API unavailable"

);



}


};







// =====================
// DELETE BY EMAIL
// =====================


const deleteByEmail = async()=>{


if(

!window.confirm(
"Delete this student?"
)

){

return;

}



try{


await API.delete(

`/users/email/${email}`

);



alert(

"Student Deleted Successfully"

);



refreshUsers();


}


catch(error){


alert(

"Delete API unavailable"

);


}


};









// =====================
// DELETE ALL
// =====================


const deleteAll = async()=>{


if(

!window.confirm(
"Delete All Students?"
)

){

return;

}



try{


await API.delete(

"/users/delete-all"

);



alert(
"All Students Deleted"
);



refreshUsers();


}


catch(error){


alert(
"Delete All API unavailable"
);


}


};









return(


<div className="manage-box">


<h2>

Manage Students

</h2>






<input

placeholder="Enter Student Email"


value={email}


onChange={

e=>setEmail(

e.target.value

)

}


/>






<button

onClick={getByEmail}

>

Search Student By Email

</button>








<input

placeholder="Student Name"


value={student.name}


onChange={

e=>setStudent({

...student,

name:e.target.value

})

}

/>






<input

placeholder="Student Email"


value={student.email}


onChange={

e=>setStudent({

...student,

email:e.target.value

})

}

/>








<div className="crud-buttons">



<button

onClick={updateByEmail}

>

Update Student By Email

</button>







<button

onClick={deleteByEmail}

>

Delete Student By Email

</button>







<button

className="danger"


onClick={deleteAll}

>

Delete All Students

</button>






</div>





</div>


)


}



export default ManageUsers;