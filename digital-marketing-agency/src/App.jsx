import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LeadForm from "./components/LeadForm";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <LeadForm />
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="faq">
          <FAQ />
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;
