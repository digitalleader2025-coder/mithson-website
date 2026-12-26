// Capabilities > Customer Support: two screens.
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CapPage, { CapHero, ProductScreen, Link, motion, DATA, MEETING, Tabs } from './shared';
import support from './assets/support.webp';

const STAGES = [
  ['Before you order', 'Requirement definition and component selection.'],
  ['During the project', 'Progress updates on drawings and samples.'],
  ['After delivery', 'Performance feedback and continual improvement.'],
];
const CONTACT = [
  ['Book a meeting', 'Microsoft Teams or Google Meet', MEETING, 'M3 7h18M7 3v4M17 3v4M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z'],
  ['Send your details', 'Submit drawings and operating conditions in one form', DATA, 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7'],
  ['Ask a question', 'Send a message or upload a file', '/connect-with-us', 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5'],
];

function Stages() {
  const [on, setOn] = useState(0);
  return (
    <div>
      <Tabs items={STAGES.map((s) => s[0])} on={on} pick={setOn} label="Stages" id="sp" />
      <div className="cp-stage" role="tabpanel" id="sp-panel" aria-labelledby={`sp-tab-${on}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={on} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}>{STAGES[on][1]}</motion.p>
        </AnimatePresence>
      </div>
      <p className="cp-reach">Contact options:</p>
      <ul className="cp-contact">
        {CONTACT.map(([name, text, path, icon], i) => (
          <motion.li key={name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Link to={path}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
              <strong>{name}</strong>{text}<i>&rarr;</i>
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export default function Support() {
  return (
    <CapPage title="Customer Support" description="Technical support before, during and after each order.">
      <CapHero
        label="Capabilities / Customer Support"
        title="Technical Support From Enquiry to Delivery"
        text="Technical assistance from initial enquiry to post-delivery, covering drawings, material selection and application questions."
        actions={<><Link to={MEETING} className="btn btn-primary">Book a Meeting</Link><Link to={DATA} className="btn btn-outline">Send an Enquiry</Link></>}
      >
        <figure className="cp-photo cp-float"><img src={support} alt="Laptop video call, a parcel of seals and a support headset" /></figure>
      </CapHero>
      <ProductScreen label="Support" title="Support Across the Project Lifecycle" tint>
        <Stages />
      </ProductScreen>
    </CapPage>
  );
}
