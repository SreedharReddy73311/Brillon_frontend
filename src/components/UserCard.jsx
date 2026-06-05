import "./UserCard.css";


function UserCard({

user,
editUser,
deleteUser

}){


return(

<div className="card">


<div className="avatar">

{
(user.studentName || user.name)
?.charAt(0)
?.toUpperCase()
}

</div>


<h2>

{user.studentName || user.name}

</h2>


<p>

📧 {user.email}

</p>



<p>

🎯 {user.eventId?.name || "No Event"}

</p>



<div className="actions">


<button

className="edit"

onClick={()=>editUser(user)}

>

Edit

</button>




<button

className="delete"

onClick={()=>deleteUser(user._id)}

>

Delete

</button>


</div>



</div>


)


}


export default UserCard;