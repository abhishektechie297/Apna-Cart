import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';

function App() {
const productList = [
  {name: "Iphone 15 Plus",
  price: 99999,
  quantity: 0}
  ,
{ name: "Galaxy Ultra S21",
  price: 99999,
  quantity: 0
}
]
  return (
    <>
    <Navbar/>
    <main className='container mt-5'>
    <ProductList productList={productList}/>
    </main>
    </>
  );
}

export default App;
