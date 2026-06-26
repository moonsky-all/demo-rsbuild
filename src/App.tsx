import './App.css';

import { defaultTexts } from './app-entry';

const App = () => {
  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <div>{ defaultTexts.join(',') }</div>
    </div>
  );
};

export default App;
