import About from "./components/About"
import CarPark from "./components/CarPark"
import Header from "./components/Header"
import Services from "./components/Services"
import RentProcess from "./components/RentProcess"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Benefits from "./components/Benefits"
import Reviews from "./components/Reviews"


const App = () => {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <CarPark />
      <About />
      <Services />
      <RentProcess />
      <Benefits />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  )
}

export default App