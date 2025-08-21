


import Nav from './components/Nav';
import Section from './components/Section';
import Menu from './components/Menu';
import Info from './components/Info';
import './App.css';

function App() {
  const hotMenu = [
    { name: "Mocha Latte", price: "€ 7.50" },
    { name: "Caffe Formaggio", price: "€ 5.00" },
    { name: "Espresso", price: "€ 3.50" },
    { name: "Chai Verde Latte", price: "€ 5.50" },
  ];
  const juicyMenu = [
    { name: "Branched Apricots", price: "€ 4.20" },
    { name: "Deep Rasberries", price: "€ 3.50" },
    { name: "Smooth Oranges", price: "€ 6.50" },
  ];
  const cosyInfo = [
    { label: "Mon-Sun", value: "8am – 11pm" },
    { label: "Caffe Retro", value: "Canto VI" },
    { label: "0123-45 67 89", value: "caffe@lorem.pge" },
  ];

  return (
    <>
      <Nav />
      <main>
        <Section id="hot" className="hot-section">
          <h1 className="section-title">Hot</h1>
          <p className="description">Hot freshly ground black coffee or a cup of exquisite tea?</p>
          <p className="subtitle">We give you that perfect cup every time.</p>
          <Menu items={hotMenu} />
        </Section>
        <Section id="juicy" className="juicy-section">
          <h1 className="section-title">Juicy</h1>
          <p className="description">Ripe fruit, freshly squeezed or blended into your choice.</p>
          <p className="subtitle">Nature's vitamins in a glass.</p>
          <Menu items={juicyMenu} />
        </Section>
        <Section id="cosy" className="cosy-section">
          <h1 className="section-title">Cosy</h1>
          <p className="description">Hang around. Enjoy the settings.</p>
          <p className="subtitle">Use our fast WiFi. Borrow a newspaper or novel.</p>
          <Info items={cosyInfo} />
        </Section>
      </main>
    </>
  );
}

export default App;
