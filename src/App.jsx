import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ProductList from './components/ProductList'
import Todo from './components/todo'
import UserManagementApp from './components/UserData'

function App() {
  const Home = () => (
    <div className="navigation">
      <ul>
        <li>
          <Link to="/product-list">Assignment 1</Link>
        </li>
        <li>
          <Link to="/todo">Assignment 2</Link>
        </li>
        <li>
          <Link to="/user-data">Assignment 3</Link>
        </li>
      </ul>
    </div>
  )

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product-list" element={<ProductList />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/user-data" element={<UserManagementApp />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
