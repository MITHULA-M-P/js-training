import "./App.css";

import Counter from "./Counter";
import StateTypes from "./StateTypes";
import InternForm from "./InternForm";
import TogglePanel from "./TogglePanel";
import InternObjectForm from "./InternObjectForm";
import InternList from "./InternList";
import InternLoader from "./InternLoader";
import FilteredInterns from "./FilteredInterns";
import EscapeHandler from "./EscapeHandler";
import FocusInput from "./FocusInput";
import RefVsState from "./RefVsState";
import StopwatchRef from "./StopwatchRef";
import Dashboard from "./Dashboard";
import SelfLearning from "./SelfLearning";

function App() {
  return (
    <div className="container">
      <h1>React Session 3 - Hooks</h1>

      <Counter />
      <StateTypes />
      <InternForm />
      <TogglePanel />
      <InternObjectForm />
      <InternList />
      <InternLoader />
      <FilteredInterns />
      <EscapeHandler />
      <FocusInput />
      <RefVsState />
      <StopwatchRef />
      <Dashboard />
      <SelfLearning />
    </div>
  );
}

export default App;