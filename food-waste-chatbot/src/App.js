import './App.css';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <div className="App">
      <div className="blur-background" />
      <header className="App-header">
        <h1>🌿 Welcome to the Food-Waste Reduction Website 🌿</h1>
        <p>This is a demo page. The chatbot is in the bottom right corner.</p>
        <p>✨🍽️🌍 Reduce food-waste, save the planet! 🌍🍽️✨</p>
      </header>
      <Chatbot />
    </div>
  );
}

export default App;
