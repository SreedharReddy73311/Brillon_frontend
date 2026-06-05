import Navbar from "../components/Navbar";

import "./EventsPage.css";


function EventsPage(){


const events=[


{
title:"Tech Summit 2026",
date:"12 Feb 2026",
description:
"Explore AI, Machine Learning and future technologies."
},


{
title:"Career Development Workshop",
date:"20 Feb 2026",
description:
"Improve resume, interview skills and industry knowledge."
}


];





return(

<div>


<Navbar/>




<div className="events-page">


<h1>

Upcoming Events

</h1>


<p>

Explore SkillSphere learning programs

</p>




<div className="events-grid">



{


events.map(

(event,index)=>(


<div

className="event-card"

key={index}

>


<h2>

{event.title}

</h2>


<h4>

{event.date}

</h4>



<p>

{event.description}

</p>



<button>

View Details

</button>



</div>


)

)


}



</div>



</div>



</div>

)


}


export default EventsPage;