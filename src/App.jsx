import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Solar from "./pages/Solar";
import Water from "./pages/Water";
import Organic from "./pages/Organic";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import AdvertisingEvents from "./pages/AdvertisingEvents";

function PlaceholderPage({ title }) {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-6">

      <div className="text-center">

        <h1 className="text-3xl font-bold text-green-800">
          {title}
        </h1>

        <p className="mt-4 text-slate-600">
          This page will be developed in an upcoming phase.
        </p>

      </div>

    </section>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<MainLayout />}>

          {/* Home */}
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          {/* Other pages */}
          {/* <Route
            path="/about"
            element={<PlaceholderPage title="About Energy Plan" />}
          /> */}

          <Route path="/solar" element={<Solar />} />

          <Route
            path="/water" element={<Water/>}
          />

          <Route
            path="/organic" element={<Organic />}
          />

          <Route
            path="/projects" element={<Projects />}
          />

          <Route
            path="/contact" element={<Contact />}
          />
          {/* <Route
            path="/contact"
            element={<PlaceholderPage title="Contact Us" />}
          /> */}

          <Route path="/advertising-events" element={<AdvertisingEvents />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;