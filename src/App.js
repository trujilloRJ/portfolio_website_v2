import React from "react";
import Background from "./components/Background";
import ContactMe from "./components/ContactMe";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Section from "./components/Section";
import SectionHeader from "./components/SectionHeader";
import Publications from "./components/Publications";
import { BACKGROUND, PROJECTS, PUBLICATIONS } from "./content";

function App() {
  return (
    <main id="top">
      <Nav />
      <Section>
        <Hero />
      </Section>
      <Section id="experience">
        <SectionHeader label="Experience" />
        <Background background={BACKGROUND} />
      </Section>
      <Section id="projects">
        <SectionHeader label="Projects" />
        <Projects projects={PROJECTS} />
      </Section>
      <Section id="publications">
        <SectionHeader label="Publications" />
        <Publications publications={PUBLICATIONS} />
      </Section>
      <Section id="contact">
        <SectionHeader label="Contact" />
        <ContactMe />
      </Section>
    </main>
  );
}

export default App;
