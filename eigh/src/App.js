import {Routes,Route} from 'react-router-dom'
import About from './About';
import Articles from './Articles';
import Home from './Home';
import './App.css';
import Layout from './components/Layout';
import List from './homework/List';
import data from "./homework/list.json";

function App() {
  const foods = data.list;
  

  

  return(
    <div >
      <List foods={foods}/>
      
      <Routes>
        <Route path='/' element={<Layout/>}>
        <Route index element={<Home />}/>
        <Route path="about" element={<About />}/>
        <Route path="articles" element={<Articles />}/>
        </Route>
      </Routes>
      
    </div>
  );
}

export default App;
