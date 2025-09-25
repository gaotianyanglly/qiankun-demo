import logo from './logo.svg';
import { Outlet, Link } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <nav>
          <Link to="/">首页</Link> | 
          <Link to="/about">关于</Link> | 
          <Link to="/vue-app">Vue子应用</Link>
        </nav>
      </header>
      <main>
        <Outlet />
        {/* 子应用容器 */}
        <div id="vue-container"></div>
      </main>
    </div>
  );
}

export default App;