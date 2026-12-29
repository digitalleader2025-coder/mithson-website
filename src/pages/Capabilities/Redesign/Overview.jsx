// Capabilities > Overview: three screens.
import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
import CapPage, { CapHero, ProductScreen, Link, motion, DATA, MEETING } from './shared';
import ProcessFlow from '../../../shared/components/ProcessFlow';
import CapabilityWheel from './CapabilityWheel';
// Unsplash photos (Unsplash License, ids ooxMySOfRRU, fteR0e2BzKo, 0Hmh461Goog, ylxM9EIw1bw); prototype and manufacture are Mithson product pictures
import material from './assets/photo-material.webp';
import design from './assets/photo-design.webp';
import prototype from './assets/photo-prototype.webp';
import manufacture from './assets/photo-manufacture.webp';
import test from './assets/photo-test.webp';
import support from '../../../assets/about/step-support.svg';

const STEPS = [
  ['Material', 'Material selection against media, temperature and pressure.', material],
  ['Design', 'Seal geometry matched to hardware and motion.', design],
  ['Prototype', 'Sample evaluation before full production.', prototype],
  ['Manufacture', 'Components molded or machined to drawing.', manufacture],
  ['Test', 'Dimensional and material testing in-house.', test],
  ['Support', 'Technical support after delivery.', support],
];
const WHY = [
  [25, '+', 'years of polymer experience'],
  [null, 'ISO 9001:2015', 'certified quality'],
  [null, 'In-house', 'testing lab for materials and seals'],
  [null, 'To drawing', 'or sample, manufactured to specification'],
];

// the number counts up once, when it first comes into view
function Count({ to }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!seen) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { ref.current.textContent = to; return undefined; }
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => { ref.current.textContent = Math.round(v); } });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref}>0</span>;
}

export default function Overview() {
  return (
    <CapPage title="Capabilities" description="Mithson capabilities from material selection and seal design to manufacture, testing and support.">
      <CapHero
        wide
        label="Our Capabilities"
        title="From Raw Material to Finished Seal"
        text="Material selection, seal design, prototyping, manufacture and testing are managed by one team, from initial requirement to final delivery."
        actions={<><Link to={DATA} className="btn btn-primary">Send Your Requirement</Link><a href="#cp-steps" className="btn btn-outline">See How We Work</a></>}
      >
        <CapabilityWheel />
      </CapHero>

      <ProductScreen label="How we work" title="Integrated Six-Stage Process">
        <ProcessFlow steps={STEPS} id="cp-steps" />
      </ProductScreen>

      <ProductScreen label="Why Mithson" title="Engineering and Quality Credentials" sub="Polymer engineering experience, certified quality management and in-house testing." tint>
        <ul className="cp-why">
          {WHY.map(([n, big, text], i) => (
            <motion.li key={text} initial={{ opacity: 0, rotateX: -70, y: 24 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.12, duration: 0.6 }}>
              <strong>{n ? <><Count to={n} />{big}</> : big}</strong>{text}
            </motion.li>
          ))}
        </ul>
        <div className="og4-actions cp-end">
          <Link to={MEETING} className="btn btn-primary">Book a Meeting</Link>
          <Link to={DATA} className="btn btn-outline">Send Your Requirement</Link>
        </div>
      </ProductScreen>
    </CapPage>
  );
}
