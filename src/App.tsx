/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-amber-200 selection:text-amber-950">
      <Navbar />
      <Hero />
      <Menu />
      <Contact />
      <Footer />
    </div>
  );
}
