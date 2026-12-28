import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Education from "./components/Education";
import Projects from "./components/Projects";
import PersonalProjects from "./components/PersonalProjects";
import TechnicalSkills from "./components/TechnicalSkills";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import Certifications from "./components/Certifications";

function App() {
    return (
        <>
            <ScrollProgress />
            <Navbar />

            <main>
                <Home />
                <Education />
                <Projects />
                <PersonalProjects />
                <TechnicalSkills />
                <Certifications />
            </main>

            <BackToTop />
            <Footer />
        </>
    );
}

export default App;