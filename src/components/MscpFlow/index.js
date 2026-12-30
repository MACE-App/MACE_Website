import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Every drawing is 104x60. MACE steps are white artwork on the step's own
// colour (--flow-fill, set per step in styles.module.css). mSCP steps are a
// small terminal window, dark in both themes.
const FILL = 'var(--flow-fill)';
const WHITE = '#FFFFFF';
const line = {fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'};
const TERM = {white: '#FFFFFF', green: '#30D158', red: '#FF453A', cyan: '#64D2FF', yellow: '#FFD60A'};

const Art = ({children}) => (
  <svg aria-hidden="true" width="104" height="60" viewBox="0 0 104 60">
    {children}
  </svg>
);

const Terminal = ({children}) => (
  <Art>
    <circle cx="10" cy="9" r="2.6" fill="#FF5F57" />
    <circle cx="18.5" cy="9" r="2.6" fill="#FEBC2E" />
    <circle cx="27" cy="9" r="2.6" fill="#28C840" />
    <g transform="translate(4 17)">{children}</g>
  </Art>
);

const ART = {
  setup: (
    <Terminal>
      <path d="M30 6l14 7v14l-14 7-14-7V13z M16 13l14 7 14-7 M30 20v14" style={{...line, stroke: TERM.white, strokeWidth: 2.5}} />
      <path d="M58 14l6 6-6 6" style={{...line, stroke: TERM.green, strokeWidth: 3}} />
      <path d="M70 27h12" style={{...line, stroke: TERM.white, strokeWidth: 3}} />
    </Terminal>
  ),
  yaml: (
    <Terminal>
      <path d="M14 10h14M22 20h18M22 30h12" style={{...line, stroke: TERM.cyan, strokeWidth: 4}} />
      <path d="M34 10h30M40 30h36" style={{...line, stroke: TERM.white, strokeWidth: 4}} />
      <path d="M46 20h14" style={{...line, stroke: TERM.yellow, strokeWidth: 4}} />
    </Terminal>
  ),
  run: (
    <Terminal>
      <path d="M26 11l9 9-9 9" style={{...line, stroke: TERM.green, strokeWidth: 4}} />
      <path d="M44 29h24" style={{...line, stroke: TERM.white, strokeWidth: 4}} />
    </Terminal>
  ),
  upload: (
    <Terminal>
      <rect x="6" y="8" width="13" height="22" rx="3" style={{...line, stroke: TERM.white, strokeWidth: 2.5}} />
      <rect x="23" y="8" width="13" height="22" rx="3" style={{...line, stroke: TERM.white, strokeWidth: 2.5}} />
      <path d="M42 19h10M47.5 14.5L52 19l-4.5 4.5" style={{...line, stroke: TERM.yellow, strokeWidth: 2.5}} />
      <rect x="58" y="6" width="34" height="26" rx="5" style={{...line, stroke: TERM.cyan, strokeWidth: 2.5}} />
      <text x="75" y="23" textAnchor="middle" style={{fill: TERM.cyan, fontSize: 11, fontWeight: 700, letterSpacing: 0.5}}>
        MDM
      </text>
    </Terminal>
  ),
  check: (
    <Terminal>
      <path d="M16 10l3 3 5-6M16 20l3 3 5-6" style={{...line, stroke: TERM.green, strokeWidth: 3}} />
      <path d="M17 27l6 6M23 27l-6 6" style={{...line, stroke: TERM.red, strokeWidth: 3}} />
      <path d="M32 10h40M32 20h28M32 30h36" style={{...line, stroke: TERM.white, strokeWidth: 3}} />
    </Terminal>
  ),
  app: (
    <Art>
      <rect x="22" y="9" width="60" height="42" rx="7" fill={WHITE} />
      <circle cx="31" cy="17" r="2.4" style={{fill: FILL}} />
      <circle cx="38.5" cy="17" r="2.4" style={{fill: FILL}} />
      <circle cx="46" cy="17" r="2.4" style={{fill: FILL}} />
      <path d="M22 24.5h60" style={{...line, stroke: FILL, strokeWidth: 2, opacity: 0.35}} />
      <path d="M32 33h24M32 42h40" style={{...line, stroke: FILL, strokeWidth: 4}} />
    </Art>
  ),
  customize: (
    <Art>
      <path d="M18 21h30M18 40h22" style={{...line, stroke: WHITE, strokeWidth: 5}} />
      <rect x="58" y="12" width="30" height="18" rx="9" fill={WHITE} />
      <circle cx="79" cy="21" r="6" style={{fill: FILL}} />
      <rect x="58" y="31" width="30" height="18" rx="9" fill={WHITE} opacity="0.45" />
      <circle cx="67" cy="40" r="6" fill={WHITE} />
    </Art>
  ),
  build: (
    <Art>
      <circle cx="30" cy="30" r="13" style={{fill: 'none', stroke: WHITE, strokeWidth: 6, strokeDasharray: '4.6 3.57'}} />
      <circle cx="30" cy="30" r="11" fill={WHITE} />
      <circle cx="30" cy="30" r="4.5" style={{fill: FILL}} />
      <path d="M50 30h9M55 25.5l4.5 4.5-4.5 4.5" style={{...line, stroke: WHITE, strokeWidth: 3}} />
      <rect x="74" y="9" width="20" height="27" rx="3" fill={WHITE} opacity="0.5" />
      <rect x="66" y="18" width="22" height="32" rx="3" fill={WHITE} />
      <path d="M71 27h12M71 34h12M71 41h7" style={{...line, stroke: FILL, strokeWidth: 2.8}} />
    </Art>
  ),
  deploy: (
    <Art>
      <path d="M52 20L24 36M52 20v16M52 20l28 16" style={{...line, stroke: WHITE, strokeWidth: 2.5, strokeDasharray: '1 6'}} />
      <circle cx="52" cy="14" r="9" fill={WHITE} />
      <path d="M52 18.5v-9M48 13.5l4-4 4 4" style={{...line, stroke: FILL, strokeWidth: 2.5}} />
      <rect x="14" y="36" width="20" height="12" rx="2.5" fill={WHITE} />
      <rect x="42" y="36" width="20" height="12" rx="2.5" fill={WHITE} />
      <rect x="70" y="36" width="20" height="12" rx="2.5" fill={WHITE} />
      <path d="M11 53h26M39 53h26M67 53h26" style={{...line, stroke: WHITE, strokeWidth: 3}} />
    </Art>
  ),
  audit: (
    <Art>
      <rect x="29" y="8" width="46" height="32" rx="5" fill={WHITE} />
      <path d="M19 49h66" style={{...line, stroke: WHITE, strokeWidth: 5}} />
      <circle cx="52" cy="24" r="10.5" style={{fill: FILL}} />
      <path d="M46.5 24l4 4 7-7.5" style={{...line, stroke: WHITE, strokeWidth: 3.2}} />
    </Art>
  ),
};

// `text` is the one-line summary shown on narrow layouts; `points` is the
// fuller detail shown when there is room for it.
const MSCP_STEPS = [
  {
    title: 'Set up',
    text: 'A container, or your own Python install',
    points: ['Clone the mSCP repo from GitHub', 'Build a container to run it in', 'Or install its Python requirements'],
    art: 'setup',
  },
  {
    title: 'Edit YAML',
    text: 'Rules and values, by hand',
    points: ['Generate a baseline file', 'Edit rules and values by hand', 'Keep changes in the custom folder'],
    art: 'yaml',
  },
  {
    title: 'Run scripts',
    text: 'Python generates the files',
    points: ['Run the guidance script with flags', 'Get scripts, profiles and docs', 'Run it again after every change'],
    art: 'run',
  },
  {
    title: 'Deploy by hand',
    text: 'Upload the built files yourself',
    points: ['Upload each profile to your MDM', 'Add the compliance script', 'Repeat when the baseline changes'],
    art: 'upload',
  },
  {
    title: 'Run the check',
    text: 'Compliance script in Terminal',
    points: ['Run the compliance script on a Mac', 'Results go to a log and a plist', 'Read them in Terminal'],
    art: 'check',
  },
];

const MACE_STEPS = [
  {
    title: 'Open the app',
    text: 'Nothing to install yourself',
    points: ['Download it and open it', 'Rules download from GitHub for you', 'Pick a platform and a framework'],
    art: 'app',
    tone: 'teal',
    to: '/docs/getting-started/installation/',
  },
  {
    title: 'Customize',
    text: 'Toggle rules, set values',
    points: ['Browse 800+ rules by section', 'Toggle rules and set values', 'Add rules, compare baselines'],
    art: 'customize',
    tone: 'orange',
    to: '/docs/compliance-editor/overview/',
  },
  {
    title: 'Build',
    text: 'Scripts, profiles, DDM',
    points: ['Scripts, profiles and DDM', 'Documentation with your branding', 'Choose the mSCP or M.A.C.E. engine'],
    art: 'build',
    tone: 'blue',
    to: '/docs/build/overview/',
  },
  {
    title: 'Deploy',
    text: 'Direct to your MDM, or as local files',
    points: ['Upload straight to your MDM', 'Jamf Pro, Intune, Fleet and more', 'Or build locally and upload it'],
    art: 'deploy',
    tone: 'purple',
    to: '/docs/build/overview/#mdm-export',
  },
  {
    title: 'Audit',
    text: 'Check what you deployed, on a real Mac',
    points: ['Run every check on a Mac at once', 'See pass or fail for every rule', 'Confirm what you deployed worked'],
    art: 'audit',
    tone: 'green',
    to: '/docs/audit/overview/',
  },
];

const MAKERS = ['NIST', 'NASA', 'DISA', 'Los Alamos National Lab', 'Industry practitioners'];

const Chevron = () => (
  <svg className={styles.chevron} aria-hidden="true" viewBox="0 0 16 16">
    <path d="M3 6l5 5 5-5" />
  </svg>
);

function Step({step}) {
  const body = (
    <>
      <span className={clsx(styles.tile, !step.tone && styles.tileTerminal)}>{ART[step.art]}</span>
      <div className={styles.cardBody}>
        <span className={styles.cardTitle}>{step.title}</span>
        <span className={styles.cardText}>{step.text}</span>
        <ul className={styles.points}>
          {step.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </>
  );
  if (step.to) {
    return (
      <Link className={clsx(styles.card, styles.cardLink, styles[step.tone])} to={step.to}>
        {body}
      </Link>
    );
  }
  return <div className={styles.card}>{body}</div>;
}

function Lane({className, logo, name, sub, steps}) {
  return (
    <div className={clsx(styles.lane, className)}>
      <div className={styles.laneHead}>
        <img className={styles.laneLogo} src={logo} alt="" width="44" height="44" />
        <span className={styles.laneLabel}>
          <strong>{name}</strong>
          <span>{sub}</span>
        </span>
      </div>
      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <React.Fragment key={step.title}>
            {i > 0 && (
              <li className={styles.sep} aria-hidden="true">
                <Chevron />
              </li>
            )}
            <li className={styles.stepItem}>
              <Step step={step} />
            </li>
          </React.Fragment>
        ))}
      </ol>
    </div>
  );
}

export default function MscpFlow() {
  const mscpLogo = useBaseUrl('/img/engine-mscp.webp');
  const maceLogo = useBaseUrl('/img/app-icon.webp');
  return (
    <figure className={styles.flow} aria-label="mSCP rules feed two ways of working: the mSCP way and the MACE way">
      <Link className={clsx(styles.source, styles.cardLink)} to="https://github.com/usnistgov/macos_security">
        <span className={styles.sourceArt}>
          <img src={mscpLogo} alt="" width="63" height="72" />
        </span>
        <span className={styles.sourceBody}>
          <span className={styles.sourceTitle}>mSCP rules</span>
          <span className={styles.sourceText}>
            Created and maintained by the macOS Security Compliance Project, a joint effort between federal security teams and practitioners from across the industry.
          </span>
          <span className={styles.chips}>
            {MAKERS.map((maker) => (
              <span className={styles.chip} key={maker}>
                {maker}
              </span>
            ))}
          </span>
        </span>
      </Link>

      {/* The fork: one line out of the rules, splitting into both lanes. */}
      <div className={styles.fork}>
        <span className={styles.forkArch} aria-hidden="true" />
        <span className={clsx(styles.forkTip, styles.forkTipLeft)} aria-hidden="true" />
        <span className={clsx(styles.forkTip, styles.forkTipRight)} aria-hidden="true" />
        <span className={styles.forkLabel}>Same rules, two ways to use them</span>
      </div>

      <div className={styles.lanes}>
        <Lane className={styles.laneMscp} logo={mscpLogo} name="The mSCP way" sub="On the command line" steps={MSCP_STEPS} />
        <Lane className={styles.laneMace} logo={maceLogo} name="The MACE way" sub="The mSCP GUI, a native Mac app" steps={MACE_STEPS} />
      </div>
    </figure>
  );
}
