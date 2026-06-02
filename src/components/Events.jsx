import React, {useState} from "react";
import "./Events.css";

import eventsData from "../data/Events.json";


function Events(){


const [active,setActive]=useState("All");



const categories=[
"All",
"Conference",
"Forum",
"Workshop",
"Networking"
];



const filteredEvents =
active==="All"
?
eventsData
:
eventsData.filter(
(event)=> event.category === active
);




return(

<div className="eventsPage">


<div className="filters">


{

categories.map((item,index)=>(


<button

key={index}

onClick={()=>setActive(item)}

className={active===item ? "active":""}

>

{item}

</button>


))

}


</div>





<div className="eventsHeader">


<h1>

All Events

</h1>


<p>

{filteredEvents.length} EVENTS

</p>


</div>







<div className="eventsGrid">


{


filteredEvents.map((event,index)=>(



<div className="eventCard" key={index}>




<div className="imageBox">



<img 

src={event.image}

alt={event.title}

/>



<div className="dateBadge">


<h2>

{event.day}

</h2>


<span>

{event.month}

</span>



</div>





<div className="category">

{event.category}

</div>




</div>







<div className="eventContent">



<h2>

{event.title}

</h2>




<div className="info">

📅 {event.date}

</div>




<div className="info">

📍 {event.place}

</div>




<p>

{event.description}

</p>





<button className="registerBtn">


Register Now →


</button>





</div>




</div>




))


}





</div>




</div>



)

}



export default Events;