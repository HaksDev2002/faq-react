import Accordion from "./components/Accordion";
import { faqData, transformFAQData } from "./data/faqData";

function App() {
  const faqItems = transformFAQData(faqData);

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {faqData.heading}
          </h1>
        </div>

        <div className="mb-12">
          <Accordion
            items={faqItems}
            defaultOpenIndex={0}
            className="shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
