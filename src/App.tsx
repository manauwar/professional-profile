// @ts-nocheck
import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import ResumeViewer from './components/ResumeViewer'
import ContactForm from './components/ContactForm'
import Agent from './components/Agent'
import Footer from './components/Footer'
import profileData from './data/profileData'

export default function App(): JSX.Element {
  const profile = profileData

  return (
    <div style={{ paddingTop: '4.5rem' }}>
      <Navbar />
      <Hero 
        personalInfo={profile.personalInfo} 
        summary={profile.professionalSummary} 
      />
      <Agent />
      <Experience experience={profile.experience} />
      <Skills technicalSkills={profile.technicalSkills} />
      <Projects projects={profile.projects} />
      <ResumeViewer 
        personalInfo={profile.personalInfo}
        competencies={profile.coreCompetencies}
        achievements={profile.achievements}
        education={profile.education}
      />
      <ContactForm personalInfo={profile.personalInfo} />
      <Footer personalInfo={profile.personalInfo} />
    </div>
  )
}
