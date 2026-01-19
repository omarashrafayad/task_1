import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import Categories from "../components/Categories";
import Brands from "../components/Brands";
import Essentials from "../components/Essentials";
import Footer from "../components/Footer";

export default function Home() {

  return (
    <main className="min-h-screen bg-white">
      <TopBar />
      <Header />
      <Navbar />

      <div className="space-y-12 pb-12">
        <section>
          <Hero />
        </section>

        <section className="container-custom">
          <SectionTitle
            title={
              <span>
                Grab the best deal on{" "}
                <span className="text-primary">Smartphones</span>
              </span>
            }
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <ProductCard />
          </div>
        </section>

        <section className="container-custom">
          <SectionTitle
            title={
              <span>
                Shop From <span className="text-primary">Top Categories</span>
              </span>
            }
          />
          <Categories />
        </section>

        <section className="container-custom">
          <SectionTitle
            title={
              <span>
                Top <span className="text-primary">Electronics Brands</span>
              </span>
            }
          />
          <Brands />
        </section>

        <section className="container-custom">
          <SectionTitle
            title={
              <span>
                Daily <span className="text-primary">Essentials</span>
              </span>
            }
          />
          <Essentials />
        </section>
      </div>
      <Footer />
    </main>
  );
}
