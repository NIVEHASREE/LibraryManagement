import React from 'react';
import { Routes, Route,BrowserRouter as Router } from 'react-router-dom';
import HomeAdmin from './components/HomeAdmin';
import AddBook from './components/AddBook';
import UserHome from './components/HomeUser';
import './index.css';
import UpdateBook from './components/UpdateBook';
import RemoveBooks from './components/RemoveBook';
import Books from './components/Books';
import IndexPage from './components/Index';
import StudentLogin from './components/StudentLogin';
import StudentSignup from './components/StudentSignup';
import AdminLogin from './components/AdminLogin';
import StudentHome from './components/StudentHome';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<IndexPage />} />
       <Route path="/adminhome" element={<HomeAdmin/>} />
       <Route path="/AddBook" element={<AddBook/>}/>
       <Route path="home" element={<UserHome/>}/>
       <Route path="/update-book" element={<UpdateBook/>}/>
       <Route path="/remove-book" element={<RemoveBooks/>}/>
       <Route path="/library" element={<Books/>}/>
       <Route path="/librarian" element={<AdminLogin/>}/>
       <Route path="/student" element={<StudentSignup/>}/>
       <Route path="/studentlogin" element={<StudentLogin/>}/>
       <Route path="/studenthome" element={<StudentHome/>}/>
      </Routes>
    </Router>
  );
}

export default App;
/*<Router>
      <Routes>
       <Route path="/" element={<Home/>} />
        <Route path="/AddBook" element={<AddBook/>}/>
        <Route path="/BookCategories" element={<BookCategories/>}/>
      </Routes>
    </Router> */