import './App.css'

import Greeting from './Greetings'
import TsxRules from './Tsxrules'
import StyledCard from './StyledCard'
import Profile from './Profile'
import SkillList from './SkillList'
import ScoreCard from './ScoreCard'
import StatusBadge from './StatusBadge'
import InternCard from './InternCard'
import Dashboard from './Dashboard'
import SelfLearning from './SelfLearning'

// React component = reusable UI block.
function App() {
  return (
    <>
      <h1>React Session 1</h1>

      <Greeting />
      <Greeting />
      <Greeting />

      <TsxRules />
      <StyledCard />
      <Profile />
      <SkillList />
      <ScoreCard />
      <StatusBadge />
      <InternCard />
      <Dashboard />
      <SelfLearning />
    </>
  )
}

export default App