import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <div className="container text-center mt-5">
        <h1>Welcome to Shoe Hub</h1>
        <p>Your one-stop shop for stylish shoes 👟</p>

        <button className="btn btn-primary mt-3">
          Shop Now
        </button>
      </div>

      <Footer />
    </>
  );
}

export default Home;