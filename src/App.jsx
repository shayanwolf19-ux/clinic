import './App.css';
import Header from './components/Header';
import MainContent from './components/maincontent'; 
import Doc from './components/doc';
import Services from './components/Services';
import AppointmentFrom from './components/AppointmentForm';
import Careneeds from './components/Careneeds';
import Employ from './components/Employ';
import How from './components/How';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Faq from './components/FAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';



function App() {
  return (
    <div className="min-h-screen bg-[#fefefe]">
      <Header/>

     
     <MainContent/>      
<Doc/> 
{/* <main className="main-container">
  <div className="service-card">
    <div className="stat">
      <h2 className="stat-number">Appointment</h2>
      <p className="stat-sub">This Week</p>
    </div>

    <div className="stat">
      <h2 className="stat-number">45</h2>
      <p className="stat-sub">Happy Patients</p>
    </div>

    <div className="stat">
      <h2 className="stat-number">200+</h2>
      <p className="stat-sub">Specialties</p>
    </div>

    <div className="stat">
      <h2 className="stat-number">150+</h2>
      <p className="stat-sub">Winning Awards</p>
    </div>
  </div>
</main> */}

<Services/>

 <AppointmentFrom/>   
 <Careneeds/>
 <Employ/>
 <How/>
 <Faq/>
 <ContactSection/>
      <Footer/>
    </div>
  );
}

export default App;
