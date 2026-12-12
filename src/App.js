import React from "react";
import Background from "./components/Background";
import ContactMe from "./components/ContactMe";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Section from "./components/Section";
import SectionHeader from "./components/SectionHeader";
import Publications from "./components/Publications";
import { BACKGROUND, PROJECTS, PUBLICATIONS } from "./content";

function App() {
  return (
    <main>
      <Section>
        <Hero />
      </Section>
      <Section>
        <SectionHeader label="Projects" />
        <Projects projects={PROJECTS} />
      </Section>
      <Section>
        <SectionHeader label="Experience" />
        <Background background={BACKGROUND} />
      </Section>
      <Section>
        <SectionHeader label="Publications" />
        <Publications publications={PUBLICATIONS} />
      </Section>
      <Section>
        <ContactMe />
      </Section>
    </main>
  );
}

export default App;
