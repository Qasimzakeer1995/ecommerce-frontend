import './App.css';
import Nav from './Components/Nav';
import Footer from './Components/Footer';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './Components/Signup';
import PrivateComponent from './Components/PrivateComponent';
import Login from './Components/Login';
import AddProduct from './Components/AddProduct';
import ProductList from './Components/ProductList';
import UpdateProduct from './Components/UpdateProduct';

function App() {
  return (
    <div className="App">
     
      <BrowserRouter>
        <Nav />
        <h1>E-Dashboard</h1>
        <Routes>
          <Route element={<PrivateComponent />} > 
            <Route path='/' element={<ProductList />} />
            <Route path='/add' element={<AddProduct />} />
            <Route path='/update/:id' element={<UpdateProduct />} />
            <Route path='/edit' element={<h1>edit</h1>} />
            <Route path='/profile' element={<h1>profile</h1>} />
            <Route path='/logout' element={<h1>logout</h1>} />
            
          </Route>
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
        </Routes>
        
      </BrowserRouter>
      <Footer />
    </div>
  );
}

export default App;
