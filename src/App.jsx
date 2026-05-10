import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Solution from './components/Solution.jsx'
import DashboardPreview from './components/DashboardPreview.jsx'
import Workflow from './components/Workflow.jsx'
import Mission from './components/Mission.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="bg-background overflow-hidden">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <DashboardPreview />
      <Workflow />
      <Mission />
      <Footer />
    </div>
  )
}

export default App
