import Hero from "../components/Hero";
import Capabilities from "../components/Capabilities";
import Signals from "../components/Signals";
import IdealClient from "../components/IdealClient";
import SelectedWork from "../components/SelectedWork";
import Questionnaire from "../components/Questionnaire";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Capabilities />
      <Signals />
      <IdealClient />
      <SelectedWork />
      <Questionnaire />
      <Footer />
    </main>
  );
}
