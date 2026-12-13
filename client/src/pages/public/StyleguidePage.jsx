// Lazy /styleguide route (noindex) demonstrating tokens, typography, UI
// primitives, Sri Lankan SVG motifs and ArtFallback variants.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { useToast } from '../../context/ToastContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useReveal from '../../hooks/useReveal';
import { formatDate, formatPrice } from '../../utils/format';
import {
  BotanicalLeaf,
  ContourLines,
  Moonstone,
} from '../../components/ornaments/Ornaments';
import Photo from '../../components/Photo';
import Alert from '../../components/ui/Alert';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Button, { ArrowAction } from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import CarouselControls from '../../components/ui/CarouselControls';
import Chip from '../../components/ui/Chip';
import EmptyState from '../../components/ui/EmptyState';
import Eyebrow from '../../components/ui/Eyebrow';
import Field from '../../components/ui/Field';
import Modal from '../../components/ui/Modal';
import SectionHeader from '../../components/ui/SectionHeader';
import Skeleton from '../../components/ui/Skeleton';
import Spinner from '../../components/ui/Spinner';
import Stepper from '../../components/ui/Stepper';
import './StyleguidePage.css';

const SWATCHES = [
  { name: 'Ivory page', token: '--bg', cls: 'bg', ratio: 'text 13.2:1' },
  { name: 'Surface', token: '--surface', cls: 'surface', ratio: 'text 14.3:1' },
  { name: 'Secondary', token: '--secondary', cls: 'secondary', ratio: 'text 11.3:1' },
  { name: 'Text', token: '--text', cls: 'text', ratio: '13.2:1 on ivory' },
  { name: 'Muted text', token: '--text-muted', cls: 'muted', ratio: '5.8:1 on ivory' },
  { name: 'Forest primary', token: '--primary', cls: 'primary', ratio: '7.0:1 on ivory' },
  { name: 'Accent (decorative)', token: '--accent', cls: 'accent', ratio: 'decorative only' },
  {
    name: 'Accent strong',
    token: '--accent-strong',
    cls: 'accent-strong',
    ratio: '6.2:1 on ivory',
  },
  { name: 'Hairline border', token: '--border', cls: 'border', ratio: 'decorative' },
  { name: 'Field border', token: '--border-input', cls: 'border-input', ratio: '3:1+ UI' },
  { name: 'Error', token: '--error', cls: 'error', ratio: '7.0:1 on ivory' },
  { name: 'Success', token: '--success', cls: 'success', ratio: '7.0:1 on ivory' },
];

export default function StyleguidePage() {
  useDocumentTitle(`Styleguide · ${HOTEL_NAME}`);
  useReveal();
  const toast = useToast();
  const [guests, setGuests] = useState(2);
  const [chip, setChip] = useState('ocean');
  const [modalOpen, setModalOpen] = useState(false);
  const [sampleField, setSampleField] = useState('');
  // Read the real hex values from CSS so no colour literal lives in JSX.
  const [hexes, setHexes] = useState({});

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const next = {};
    SWATCHES.forEach((swatch) => {
      next[swatch.token] = styles.getPropertyValue(swatch.token).trim().toUpperCase();
    });
    setHexes(next);
  }, []);

  // Keep search engines out of the internal design reference route.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <div className="container styleguide">
      <header className="styleguide__header">
        <Eyebrow>Design system · noindex</Eyebrow>
        <h1 className="styleguide__type-hero">
          Warm cream, <em>forest green</em>, and coastal light.
        </h1>
        <p className="lead">
          Internal token and component reference for {HOTEL_NAME}. The site uses a single light
          theme; every colour token below is the live value.
        </p>
      </header>

      <section className="styleguide__section" aria-labelledby="sg-colors">
        <SectionHeader
          eyebrow="Palette"
          titleId="sg-colors"
          title={
            <>
              Design <em>tokens</em>
            </>
          }
          subtitle="All colours are defined as CSS custom properties in src/styles/tokens.css."
        />
        <div className="styleguide__grid">
          {SWATCHES.map((swatch) => (
            <div className="swatch" key={swatch.token}>
              <div className={`swatch__chip swatch__chip--${swatch.cls}`} />
              <div className="swatch__meta">
                <strong>{swatch.name}</strong>
                <code>{swatch.token}</code>
                <span className="swatch__hex">{hexes[swatch.token] || '—'}</span>
                <span className="swatch__badge">{swatch.ratio}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="styleguide__section" aria-labelledby="sg-type">
        <SectionHeader
          eyebrow="Typography"
          titleId="sg-type"
          title={
            <>
              Display serif &amp; <em>clean sans</em>
            </>
          }
          subtitle="Tabular numerals keep USD prices and en-GB dates aligned."
        />
        <div className="styleguide__type-row">
          <p className="styleguide__type-hero">
            Wake up to the <em>ocean</em>
          </p>
          <h2>
            Rooms made for <em>slow mornings</em>
          </h2>
          <p className="lead">
            Body text stays between 17px and 18px with a maximum line length of 65ch.
          </p>
          <p className="tabular-nums">
            Sample rate: <strong>{formatPrice(65)}</strong> / night · {formatDate('2026-12-12')} (All
            prices are in US dollars (USD).)
          </p>
          <p>
            Greetings: <span lang="si">ආයුබෝවන්</span> · <span lang="ta">வணக்கம்</span> ·{' '}
            <span lang="si">ස්තූතියි</span> · <span lang="ta">நன்றி</span>
          </p>
        </div>
      </section>

      <section className="styleguide__section" aria-labelledby="sg-actions">
        <SectionHeader
          eyebrow="Actions & controls"
          titleId="sg-actions"
          title={
            <>
              Buttons, pills &amp; <em>chips</em>
            </>
          }
        />
        <div className="styleguide__row">
          <ArrowAction as={Link} to="/rooms">
            Explore rooms
          </ArrowAction>
          <Button variant="secondary" onClick={() => toast.info('Sample notification toast.')}>
            Show toast
          </Button>
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Open modal
          </Button>
          <Button variant="danger" onClick={() => toast.error('Sample error alert toast.')}>
            Error toast
          </Button>
          <Link className="ghost-link" to="/">
            Ghost underline link
          </Link>
          <CarouselControls onPrev={() => {}} onNext={() => {}} prevLabel="Prev" nextLabel="Next" />
        </div>
        <div className="styleguide__row">
          <Chip active={chip === 'ocean'} onClick={() => setChip('ocean')}>
            Ocean view
          </Chip>
          <Chip active={chip === 'garden'} onClick={() => setChip('garden')}>
            Garden
          </Chip>
          <Chip active={chip === 'family'} onClick={() => setChip('family')}>
            Family space
          </Chip>
          <Stepper value={guests} onChange={setGuests} />
          <Badge tone="saffron" dot>
            From {formatPrice(65)}
          </Badge>
          <Badge tone="sample">Sample</Badge>
          <Badge tone="success" dot>
            Available
          </Badge>
          <Avatar name="Amelia Hart" />
          <Avatar name="Priya Raman" />
          <Avatar name="Noah Lindqvist" />
        </div>
      </section>

      <section className="styleguide__section" aria-labelledby="sg-forms">
        <SectionHeader
          eyebrow="Forms & feedback"
          titleId="sg-forms"
          title={
            <>
              Fields, alerts &amp; <em>states</em>
            </>
          }
        />
        <div className="styleguide__grid styleguide__grid--wide">
          <Card title="Sample fields">
            <div className="stack">
              <Field label="Guest name" hint="No account needed">
                {(props) => (
                  <input
                    {...props}
                    className="input"
                    value={sampleField}
                    placeholder="Your name"
                    onChange={(event) => setSampleField(event.target.value)}
                  />
                )}
              </Field>
              <Field label="Check-out" error="Check-out must be after check-in.">
                {(props) => <input {...props} className="input" type="date" defaultValue="" />}
              </Field>
            </div>
          </Card>

          <Card title="Feedback & loading">
            <div className="stack">
              <Alert tone="info" title="Sri Lanka time">
                Dates and times are in Sri Lanka time (UTC+5:30).
              </Alert>
              <Skeleton variant="heading" />
              <Skeleton variant="text" />
              <div className="styleguide__row">
                <Spinner label="Loading sample" />
                <span>Moonstone spinner</span>
              </div>
            </div>
          </Card>
        </div>
        <Card>
          <EmptyState title="Nothing queued right now">
            <p>Empty states pair the Moonstone motif with a calm next step.</p>
          </EmptyState>
        </Card>
      </section>

      <section className="styleguide__section" aria-labelledby="sg-motifs">
        <SectionHeader
          eyebrow="Motifs & fallbacks"
          titleId="sg-motifs"
          title={
            <>
              Ornaments &amp; <em>ArtFallback</em>
            </>
          }
        />
        <div className="styleguide__grid styleguide__grid--wide">
          <div className="styleguide__motif-box">
            <Moonstone size={96} />
            <strong>Moonstone ornament</strong>
          </div>
          <div className="styleguide__motif-box styleguide__motif-box--forest">
            <BotanicalLeaf />
            <strong>Botanical leaf sway</strong>
          </div>
          <div className="styleguide__motif-box">
            <ContourLines />
            <strong>Tea-hill contours</strong>
          </div>
        </div>
        <div className="styleguide__grid styleguide__grid--wide">
          <Photo name="missing-coast" alt="Sunset coast fallback" ratio="3/2" variant="sunset-coast" />
          <Photo name="missing-tea" alt="Tea hills fallback" ratio="3/2" variant="tea-hills" />
          <Photo name="missing-room" alt="Room fallback" ratio="3/2" variant="room" />
          <Photo name="missing-food" alt="Food fallback" ratio="3/2" variant="food" />
        </div>
      </section>

      <Modal
        open={modalOpen}
        title="Sample dialog"
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setModalOpen(false)}>Done</Button>
          </>
        }
      >
        <p>On desktop this scales in; on narrow mobile screens it slides up as a bottom sheet.</p>
      </Modal>
    </div>
  );
}
