import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import Header from './components/header'
import Hero from './components/Hero'
import Products from './components/Products'
import Footer from './components/Footer'

function App() {

  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("")


  useEffect(() => {
    fetchProducts();
  }, [])

  //filter the product you get from the API by what they type in search box
  const filteredProduct = products.filter((pro) => {
    return pro.title.includes(search) || pro.description.includes(search)
  })

  //LOGIC: a cunction that sends request to the server
  const fetchProducts = () => {
    fetch('https://dummyjson.com/products')
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      // console.log(data.products) 
      
      setProducts(data.products)
      setError(false)
      setLoading(false)
    })
    .catch((error) => {
      // console.log(error)
      setError(true)
      setProducts([])
      setLoading(false)
    })
  }

  // fetchProduct()


  return (
    <>

      <Header />
      <main>
        <Hero setProducts = {setProducts} setSearch={setSearch}/>
        <Products products={filteredProduct} error = {error} loading = {loading} />
      </main>
      
      <Footer />

    </>
  )
}

export default App
