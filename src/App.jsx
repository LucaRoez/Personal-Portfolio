import { useEffect, useState } from 'react';
import './App.css';

import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Banner from './components/Banner';
import Contact from "./components/Contact";
import Services from './components/Services';
import Footer from './components/Footer';
import Products from "./components/Products";

function App() {
    const [contactRequest, setContactRequest] = useState(null);

    useEffect(() => {
        const revealItems = document.querySelectorAll("[data-reveal]");

        if (!("IntersectionObserver" in window)) {
            revealItems.forEach((item) => item.classList.add("is-revealed"));
            return undefined;
        }

        revealItems.forEach((item) => item.classList.add("reveal-ready"));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01 });

        revealItems.forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);

    // enlace entre los híper-vínculos del componente Services con el formulario en Contact
    const handleWhatsAppContact = (message) => setContactRequest({ message });

    return (
        <>
        <div className="root-container">
            <header>
            <NavBar />
            </header>
            <main>
            <div className="site-eyebrow ps-1">
                <h1>Desarrollo Web y Software en Paraguay | Luca Rodríguez</h1>
            </div>
            <Hero />
            <Banner />
            <Services onWhatsAppContact={handleWhatsAppContact} />
            <Products />
            <Contact contactRequest={contactRequest} />
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
        </>
    )
}

export default App
