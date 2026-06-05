import {useState} from "react";
import API from "../api";

import "./AdminLogin.css";


function AdminLogin({setAdmin}){


const [data,setData]=useState({

email:"",
password:""

});


const [error,setError]=useState("");




const login=async(e)=>{


e.preventDefault();


setError("");



try{


const res = await API.post(

"/auth/login",

{

email:data.email,

password:data.password

}

);



localStorage.setItem(

"token",

res.data.token

);



setAdmin(true);



}


catch(err){


setError(

err.response?.data?.message ||

"Invalid Admin Credentials"

);


}


};






return(


<div className="admin-login-page">


<div className="admin-login-card">


<div className="admin-login-header">


<h2>

Admin Login

</h2>


<p>

Login to manage students and registrations

</p>


</div>





<form 
className="admin-form"
onSubmit={login}
>



<label>

Email

</label>


<input

type="email"

placeholder="admin@gmail.com"


value={data.email}


onChange={

e=>setData({

...data,

email:e.target.value

})

}

/>






<label>

Password

</label>



<input

type="password"

placeholder="Enter Password"


value={data.password}


onChange={

e=>setData({

...data,

password:e.target.value

})

}


/>





{

error &&

<p className="login-error">

{error}

</p>

}





<button>

Login

</button>




</form>



</div>



</div>


)


}



export default AdminLogin;