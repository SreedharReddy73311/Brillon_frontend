import "./Sidebar.css";


function Sidebar({setTab,logout}){


return(

<div className="sidebar">


<div>

<div className="brand">

<h2>
SkillSphere
</h2>

<p>
Admin Console
</p>

</div>



<button onClick={()=>setTab("all")}>

All Users

</button>



<button onClick={()=>setTab("add")}>

Create User

</button>




<button onClick={()=>setTab("update")}>

Manage Users

</button>




<button onClick={()=>setTab("delete")}>

Delete Records

</button>


</div>




<button

className="logout"

onClick={logout}

>

Logout

</button>




</div>

)


}


export default Sidebar;