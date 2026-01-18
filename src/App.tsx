import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Layout } from "./components/Layout";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Tools } from "./components/Tools";
import { TechStack } from "./components/TechStack";
import { Contact } from "./components/Contact";
import { PageWrapper } from "./components/PageWrapper";

function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper className="space-y-32">
                <Hero />
                <Projects />
                <Experience />
                <Tools />
                <TechStack />
                <Contact />
              </PageWrapper>
            }
          />
          <Route
            path="/projects"
            element={
              <PageWrapper>
                <Projects />
                <Contact/>
              </PageWrapper>
            }
          />
          <Route
            path="/experience"
            element={
              <PageWrapper>
                <Experience />
                <Contact/>
              </PageWrapper>
            }
          />
          <Route
            path="/tools"
            element={
              <PageWrapper className="space-y-32">
                <Tools />
                <TechStack />
                <Contact/>
              </PageWrapper>
            }
          />
          <Route
            path="/contact"
            element={
              <PageWrapper>
                <Contact />
              </PageWrapper>
            }
          />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

export default App;
