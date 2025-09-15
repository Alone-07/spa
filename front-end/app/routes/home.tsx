import { useNavigate } from "react-router";
import type { Route } from "./+types/home";
import { useEffect } from "react";
import { isLoggedIn } from "~/service";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    isLoggedIn().then((res) => {
      if(res === false) {
        navigate('/login');
      }
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to <span className="text-gray-800">SPA & Salon</span>
          </h1>
          <p className="text-lg md:text-xl mb-6 text-gray-600">
            Relax, refresh, and rejuvenate with our premium salon & spa services.
          </p>
          <a
            href="/services"
            className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            Book Appointment
          </a>
        </div>
        <div className="flex-1 mt-10 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1611&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Salon"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="px-6 md:px-20 py-12 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              name: "Haircut",
              img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
            {
              name: "Facial",
              img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
            {
              name: "Spa",
              img: "https://plus.unsplash.com/premium_photo-1679430887921-31e1047e5b55?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
          ].map((service) => (
            <div
              key={service.name}
              className="bg-white border rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={service.img}
                alt={service.name}
                className="h-48 w-full object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{service.name}</h3>
                <p className="text-gray-600 mt-2">
                  Experience the best {service.name.toLowerCase()} in town.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 md:px-20 py-16 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="text-gray-600 mb-4">
            At SPA & Salon, we are dedicated to providing the best beauty and
            relaxation services to our clients. Our professional staff ensures
            you leave refreshed and confident.
          </p>
          <a
            href="/about"
            className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            Learn More
          </a>
        </div>
        <div className="flex-1">
          <img
            src="https://plus.unsplash.com/premium_photo-1661380558859-40df8dd91dfd?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="About us"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-6 text-center">
        <p>© {new Date().getFullYear()} SPA & Salon. All rights reserved.</p>
      </footer>
    </div>
  );
}
