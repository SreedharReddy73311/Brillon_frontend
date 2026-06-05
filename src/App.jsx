import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";


import EventsPage from "./pages/EventsPage";

import UserDashboard from "./pages/UserDashboard";


import AdminLogin from "./pages/AdminLogin";

import AdminPanel from "./pages/AdminPanel";





function App(){


const [admin,setAdmin] = useState(

localStorage.getItem("token")
? true
: false

);




const logout = ()=>{


localStorage.removeItem("token");


setAdmin(false);


};





return(

<BrowserRouter>


<Routes>


<Route

path="/"

element={<Navigate to="/events"/>}

/>




<Route

path="/events"

element={<EventsPage/>}

/>




<Route

path="/users"

element={<UserDashboard/>}

/>





<Route

path="/admin"

element={

admin

?

<AdminPanel logout={logout}/>

:

<AdminLogin setAdmin={setAdmin}/>

}

/>



</Routes>


</BrowserRouter>


);


}


export default App;