import { Link } from "react-router-dom";

import "./Navbar.css";


function Navbar(){


return(

<nav className="main-navbar">


<div className="nav-logo">

<span>S</span>

SkillSphere

</div>



<div className="nav-links">


<Link to="/events">

Events

</Link>


<Link to="/users">

Users

</Link>


<Link

className="admin-btn"

to="/admin"

>

Admin Panel

</Link>


</div>



</nav>

)


}


export default Navbar;