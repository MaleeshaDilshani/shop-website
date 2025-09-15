export default function Hero() {
  return (
    <section id="home" className="container my-4">
      <div
        className="p-5 hero text-white d-flex flex-column justify-content-center align-items-center text-center"
        style={{
          backgroundImage: "url('src/assets/Online shopping_.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "50vh",
          borderRadius: "10px"
        }}
      >
        <h1 className="display-6 fw-bold" style={{ color: 'black' }}>Quality Products, Seamless Shopping</h1>
        <p className="lead mb-3 " style={{ color: 'black' }}>
          Explore our catalog, filter by category, search by title, and add to your cart — all without page reloads.
        </p>
        <a className="btn btn-primary" href="#products">Browse Products</a>
      </div>
    </section>
  )
}
