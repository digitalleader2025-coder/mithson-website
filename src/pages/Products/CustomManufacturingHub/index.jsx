// Custom Manufacturing: one page for molded and machined parts. Reuses the short product page top and the shared flowchart.
import ShortProductPage from '../../../shared/components/ShortProductPage';
import ProcessFlow from '../../../shared/components/ProcessFlow';
import '../../../shared/components/ProductScreens/ProductScreens.css';
import { customManufacturingHub as page } from '../../../content/customManufacturingHub';
import './Hub.css';

function Ways() {
  return (
    <section className="cm-screen">
      <div className="container">
        <p className="cm-k">Manufacturing routes</p>
        <h2>Custom Molded and Custom Machined Products</h2>
        <p className="cm-sub">Two manufacturing routes, selected against part geometry, material and quantity.</p>
        <div className="hub-ways">
          <div className="cm-card hub-art-card"><img className="hub-art" src={page.waysImage} alt="Molded bellows, diaphragm, bush and gasket beside machined PEEK and PTFE rings, flange and block, on an engineering drawing" /></div>
          <ol className="hub-way-list">
            {page.ways.map((w, i) => (
              <li key={w.name} className="cm-card">
                <span className="hub-num" aria-hidden="true">{i + 1}</span>
                <div><h3>{w.name}</h3><p>{w.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <p className="cm-note">{page.waysNote}</p>
      </div>
    </section>
  );
}

function Flow() {
  return (
    <section className="cm-screen">
      <div className="container">
        <p className="cm-k">Customization</p>
        <h2>From Customer Drawing to Finished Component</h2>
        <ProcessFlow steps={page.steps} long />
      </div>
    </section>
  );
}

export default function CustomManufacturingHubPage() {
  return (
    <ShortProductPage page={page} image={page.image}>
      <Ways />
      <Flow />
    </ShortProductPage>
  );
}
