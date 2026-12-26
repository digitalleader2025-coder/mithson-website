// Capabilities > In-House Testing: two screens, then the material test records.
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CapPage, { FirstScreen, ProductScreen, Link, motion, DATA, Tabs } from './shared';
import { RecordCards } from '../CapabilityPage';
import { materialRecords } from '../../../content/hsse';
import lab from '../../../assets/site-images/in-house-testing.webp';
import samples from './assets/testing-samples.webp';

const CHECKS = [
  ['Material check', 'Raw material verified against specification'],
  ['Prototype test', 'Dimensional, mechanical and chemical checks'],
  ['In-process check', 'In-process inspection during production'],
  ['Final inspection', 'Dimensional, visual and functional inspection to drawing'],
];
const GROUPS = [
  ['Material', [['Universal testing machine', 'tensile strength and elongation'], ['Specific gravity', 'density'], ['MDR rheometer', 'cure characteristics'], ['Shore A and D', 'hardness'], ['Compression set', 'elastic recovery']]],
  ['Dimensions', [['Video measuring machine with CMM', 'precision dimensions'], ['Profile projector', 'seal profile'], ['Microscope', 'surface and edges'], ['2D height master', 'heights'], ['Roughness tester', 'surface finish']]],
  ['Performance', [['Seal endurance rig', 'pressure, temperature and motion'], ['Hydraulic seal rigs', 'simulated operating conditions']]],
];

function Equipment() {
  const [on, setOn] = useState(0);
  const [name, list] = GROUPS[on];
  return (
    <div className="cp-equip">
      <motion.figure initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <img src={samples} alt="Tensile test pieces, hardness test discs, seal rings and a steel rule" />
      </motion.figure>
      <div>
        <Tabs items={GROUPS.map((g) => g[0])} on={on} pick={setOn} label="Kinds of check" id="ts" />
        <div className="mu2-card cp-list" role="tabpanel" id="ts-panel" aria-labelledby={`ts-tab-${on}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul key={name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {list.map(([machineName, use], i) => (
                <motion.li key={machineName} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                  <strong>{machineName}</strong><span>{use}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
        <div className="cp-foot">
          <p>Quality records are supplied with the parts.</p>
          <Link to={DATA} className="btn btn-primary">Ask About Testing</Link>
        </div>
      </div>
    </div>
  );
}

export default function Testing() {
  return (
    <CapPage title="In-House Testing" description="Material, dimensional and performance testing in the Mithson laboratory.">
      <FirstScreen label="Capabilities / In-House Testing" title="In-House Laboratory Testing" sub="Material verification, dimensional inspection and seal performance testing in one facility.">
        <div className="cp-lab">
          <motion.figure initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <img src={lab} alt="Mithson testing and inspection lab" /><figcaption>Mithson in-house testing and inspection lab</figcaption>
          </motion.figure>
          <ol>
            {CHECKS.map(([name, text], i) => (
              <motion.li key={name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.12 }}>
                <b>{i + 1}</b><strong>{name}</strong>{text}
              </motion.li>
            ))}
          </ol>
        </div>
      </FirstScreen>

      <ProductScreen label="Equipment" title="Testing and Inspection Equipment" tint>
        <Equipment />
      </ProductScreen>

      <section className="section cp-records">
        <div className="container">
          <h2 className="section-title capability-heading">Material test records</h2>
          <p className="capability-lead">These records cover the named materials and compounds.</p>
          <RecordCards records={materialRecords} />
        </div>
      </section>
    </CapPage>
  );
}
