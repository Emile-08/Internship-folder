import "./App.css";
import  { Routes, Route } from 'react-router-dom'

import Header from "./Components/Header";
import Hero from "./Components/Hero";
import ProjectManagement from "./Components/ProjectManagement";
import WorkTogether from "./Components/WorkTogether";
import Extensions from "./Components/extensions";
import Customize from "./Components/customise";
import Pricing from "./Components/Pricing";
import CTA from "./Components/CTA";
import Data from "./Components/Data";
import Sponsors from "./Components/Sponsors";
import Apps from "./Components/apps";
import Testimonials from "./Components/testimonials";
import FinalCTA from "./Components/FinalCTA";
import Footer from "./Components/footer";



function App() {
  return (
        <>
        
          <Header />
            <main>
              <Hero />

              <ProjectManagement />
            
              <WorkTogether />

              <Extensions />

              <Customize />

              <Pricing />

              <CTA />
            
              <Data />

              <Sponsors />

              <Apps />

              <Testimonials />

              <FinalCTA />
            </main>
              <Footer />
            
)
{/* <BrowserRouter>

    <Header />

    <Routes>

        <Route path="/" element={<Hero />} />

        <Route path="/products" element={<ProjectManagement />} />

        <Route path="/solutions" element={<WorkTogether />} />

        <Route path="/resources" element={<Customize />} />

        <Route path="/pricing" element={<Pricing />} />

    </Routes>

</BrowserRouter>     */}
</>
);

}
export default App;