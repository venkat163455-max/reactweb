//import logo from './logo.svg';
import './Styles.css';
import './Navstyle.css';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import NavHeader from './components/Nav-header';
import Footer from './components/Footer';
import Subscribe from './components/Subscribe';
import Contactus from './components/Contactus';
import Aboutus from './components/Aboutus';
import Career from './components/Career';


function App() {
  return (
   
    <div className="App">
      <NavHeader />
      <Routes>
        <Route path='/' element = {<Home />} />
        <Route path='/company/aboutus' element = {<Aboutus />} />
      <Route path='/company/career' element = {<Career />} />
        <Route path='/company/contactus' element = {<Contactus /> } />
      </Routes> 
      
      <Subscribe />
      <Footer />
    </div>
  );
}

export default App;
