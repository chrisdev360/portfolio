import Header from './components/Header'
import AboutSection from './components/AboutSection'
import ExperienceSection from './components/ExperienceSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import useTheme from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main id="inicio">
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
      </main>

    </>
  )
}
