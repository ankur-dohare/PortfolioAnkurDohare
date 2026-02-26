import './App.css';
import ContentArea from './components/ContentArea';
import NavBar from'./components/reusable/ButtonAppBar';
function App() {
  return (
    <div className="App">
      <NavBar/>
        <ContentArea/>
    </div>
  );
}

export default App;
