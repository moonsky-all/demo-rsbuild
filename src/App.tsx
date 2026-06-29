import './App.css';

import { defaultTexts } from './app-entry';

console.log(defaultTexts);

const App = () => {
  return (
    <div className="content">
      <h1>Rsbuild with React 你好哈</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <div>{ defaultTexts.join(',') }</div>
    </div>
  );
};

export default App;
