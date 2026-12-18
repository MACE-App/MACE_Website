import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import {LOGO_OPTIONS, LOGO_GROUPS, ASSET_TO_FILE, ASSET_TO_LABEL} from '../SettingsDemo/logoOptions';
import {scheduledLogo} from '../SettingsDemo/logoSchedule';
import styles from './styles.module.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const GROUP_NOTES = {
  'Default & Seasons': 'The everyday logo, plus the four that fill the gaps between holidays.',
  Holidays: 'The big ones get a week or two each.',
  'National Days': 'Short appearances, usually the day itself and the day either side.',
  Characters: 'Never scheduled. Pick one yourself with Logo Override.',
  Extras: 'Used elsewhere in the app, so they are not in the logo picker.',
};

// App artwork that is not a main menu logo, so it has no entry in the picker.
const EXTRAS = [
  {value: 'extra_binary', label: 'Binary', file: 'binary'},
  {value: 'extra_pencil_checklist', label: 'Pencil Checklist', file: 'pencil-checklist'},
  {value: 'extra_shield', label: 'Shield', file: 'shield'},
  {value: 'extra_writing', label: 'Writing', file: 'writing'},
  {value: 'extra_tour_guide', label: 'Tour Guide', file: 'tour-guide'},
  {value: 'extra_settings', label: 'Settings', file: 'settings-mascot'},
  {value: 'extra_peek', label: 'Peek', file: 'peek-mascot'},
].map((extra) => ({...extra, group: 'Extras'}));

const SEASONS = {
  logo_spring: 'March to May',
  logo_summer: 'June to August',
  logo_fall: 'September to November',
  logo_winter: 'December to February',
};

const formatDay = (d) => `${MONTHS[d.getMonth()]} ${d.getDate()}`;

// Runs the app's own schedule over every day of the year and records the first
// and last day each logo shows, so the dates here can never drift from it.
function buildCalendar(year) {
  const spans = {};
  for (let d = new Date(year, 0, 1); d.getFullYear() === year; d = new Date(year, d.getMonth(), d.getDate() + 1)) {
    const asset = scheduledLogo(d);
    const days = (spans[asset] ??= []);
    days.push(d);
  }

  const text = {};
  Object.entries(spans).forEach(([asset, days]) => {
    if (SEASONS[asset]) return;
    let first = days[0];
    let last = days[days.length - 1];
    // A window that crosses New Year shows up as two pieces of the same year.
    const gap = days.findIndex((d, i) => i > 0 && d - days[i - 1] > 40 * 86400000);
    if (gap > 0) {
      first = days[gap];
      last = days[gap - 1];
    }
    text[asset] = first.getTime() === last.getTime() ? formatDay(first) : `${formatDay(first)} – ${formatDay(last)}`;
  });
  // The app flips a coin between the two jesters.
  text.logo_april_fools_2 = text.logo_april_fools;
  return text;
}

function when(option, calendar) {
  if (option.value === 'logo') return 'Whenever Holiday Logo is off';
  if (SEASONS[option.value]) return SEASONS[option.value];
  if (option.group === 'Characters') return 'Any time you like';
  if (option.group === 'Extras') return 'App extra';
  return calendar?.[option.value] ?? '';
}

export default function LogoGallery() {
  const base = useBaseUrl('/img/logos/');
  // Dates depend on the visitor's clock, so they are filled in after hydration.
  const [state, setState] = useState(null);

  useEffect(() => {
    const now = new Date();
    setState({
      year: now.getFullYear(),
      today: scheduledLogo(now),
      calendar: buildCalendar(now.getFullYear()),
    });
  }, []);

  const options = [...LOGO_OPTIONS.filter((o) => o.file), ...EXTRAS];
  const todayFile = state && ASSET_TO_FILE[state.today];

  return (
    <div className={styles.gallery}>
      {todayFile && (
        <div className={styles.today}>
          <img src={`${base}${todayFile}.webp`} alt="" width="256" height="256" />
          <div>
            <span className={styles.todayEyebrow}>In the app today</span>
            <span className={styles.todayName}>{ASSET_TO_LABEL[state.today]}</span>
            <span className={styles.todayNote}>
              What MACE shows on its main menu right now with Holiday Logo turned on.
            </span>
          </div>
        </div>
      )}

      {[...LOGO_GROUPS, 'Extras'].map((group) => {
        const items = options.filter((o) => o.group === group);
        return (
          <section key={group} className={styles.group}>
            <Heading as="h2" id={group.toLowerCase().replace(/[^a-z]+/g, '-')}>
              {group} <span className={styles.groupCount}>{items.length}</span>
            </Heading>
            <p className={styles.groupNote}>
              {GROUP_NOTES[group]}
              {state && (group === 'Holidays' || group === 'National Days') && ` Dates shown are for ${state.year}.`}
            </p>
            <div className={styles.grid}>
              {items.map((option) => {
                const isToday = state?.today === option.value;
                return (
                  <figure key={option.value} className={clsx(styles.tile, isToday && styles.tileToday)}>
                    {isToday && <span className={styles.todayBadge}>Today</span>}
                    <img
                      src={`${base}${option.file}.webp`}
                      alt={`MACE ${option.label} logo`}
                      width="256"
                      height="256"
                      loading="lazy"
                    />
                    <figcaption>
                      <span className={styles.name}>{option.label}</span>
                      <span className={styles.when}>{when(option, state?.calendar)}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
