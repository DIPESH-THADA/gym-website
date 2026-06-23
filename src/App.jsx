import "./App.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import LeadModal from "./components/feedback/LeadModal";
import Toast from "./components/feedback/Toast";
import BmiTool from "./components/sections/BmiTool";
import Coaching from "./components/sections/Coaching";
import Facilities from "./components/sections/Facilities";
import Faq from "./components/sections/Faq";
import FinalCta from "./components/sections/FinalCta";
import Hero from "./components/sections/Hero";
import Intro from "./components/sections/Intro";
import Membership from "./components/sections/Membership";
import Programs from "./components/sections/Programs";
import Schedule from "./components/sections/Schedule";
import Testimonials from "./components/sections/Testimonials";
import { useState } from "react";

function App() {
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");

  const openModal = (type, item = "") => {
    setModal({ type, item });
  };

  const closeModal = () => {
    setModal(null);
  };

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  return (
    <div id="top" className="site-shell">
      <Header onOpenModal={openModal} />

      <main>
        <Hero onOpenModal={openModal} />
        <Intro />
        <Facilities />
        <Programs onOpenModal={openModal} />
        <Schedule onOpenModal={openModal} />
        <Coaching onOpenModal={openModal} />
        <BmiTool />
        <Membership onOpenModal={openModal} />
        <Testimonials />
        <Faq />
        <FinalCta onOpenModal={openModal} />
      </main>

      <Footer onOpenModal={openModal} onShowToast={showToast} />
      <LeadModal
        modal={modal}
        onClose={closeModal}
        onOpenModal={openModal}
      />
      <Toast message={toast} />
    </div>
  );
}

export default App;
