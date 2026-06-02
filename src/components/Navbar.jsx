import React from "react";
import "./Navbar.css";


function Navbar(){


return(

<nav className="navbar">


<div className="logoBox">


<div className="logoIcon">

V

</div>


<h2>

VIGASI

</h2>


</div>





<ul className="navLinks">


<li>Home</li>

<li>About</li>

<li>
Product
</li>

<li className="active">
Events
</li>

<li>Careers</li>

<li>Contact</li>


</ul>





<button className="startBtn">

GET STARTED

</button>




</nav>


)

}



export default Navbar;