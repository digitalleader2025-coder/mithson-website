// Capabilities > Customer Support: two screens.
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CapPage, { CapHero, ProductScreen, Link, motion, DATA, MEETING, Tabs } from './shared';
import ColorIcon from '../../../shared/components/ColorIcon';
import support from './assets/support.webp';

const STAGES = [
  ['Pre-order', 'Requirement definition and component selection.'],
  ['Project execution', 'Progress updates on drawings and samples.'],
  ['Post-delivery', 'Performance feedback and continual improvement.'],
];
const CONTACT = [
  ['Book a meeting', 'Microsoft Teams or Google Meet', MEETING, 'calendar'],
  ['Submit application data', 'Submit drawings and operating conditions in one form', DATA, 'clipboard'],
  ['Technical query', 'Send a message or upload a file', '/connect-with-us', 'chat'],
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
              <ColorIcon name={icon} />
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
        <figure className="cp-photo cp-float"><img src={support} alt="Support engineer with a headset and laptop, beside message, calendar, quality badge and email panels" /></figure>
      </CapHero>
      <ProductScreen label="Support" title="Support Across the Project Lifecycle" tint>
        <Stages />
      </ProductScreen>
    </CapPage>
  );
}
