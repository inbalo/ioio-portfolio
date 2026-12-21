import { Plus } from "lucide-react";
import {
  BrowserFrame,
  FlexTopBar,
  FormField,
  HintBox,
  MiniCalendar,
  OptionCard,
  OptionRow,
  PhoneFrame,
  PricePill,
  PrimaryButton,
  SkipLink,
  SummaryPanel,
  TrailerDrawing,
} from "./FlexUI";

const sizes = [
  { title: "6′ × 10′", subtitle: "1-bedroom home", price: "$100/mo", size: "small" as const },
  { title: "7′ × 14′", subtitle: "2-bedroom home", price: "$200/mo", size: "medium" as const, badge: "Most popular" },
  { title: "14′ × 14′", subtitle: "4-bedroom home", price: "$300/mo", size: "large" as const },
];

export const FlexSizeOptions = ({ includeCustom = true }: { includeCustom?: boolean }) => (
  <div className="flex-size-grid">
    {sizes.map((size) => (
      <OptionCard
        key={size.title}
        icon={<TrailerDrawing size={size.size} />}
        title={size.title}
        subtitle={size.subtitle}
        price={<PricePill from>{size.price}</PricePill>}
        badge={size.badge}
        selected={size.title === "7′ × 14′"}
      />
    ))}
    {includeCustom && (
      <OptionCard
        icon={<span className="flex-custom-icon"><Plus aria-hidden="true" /></span>}
        title="Custom"
        subtitle="Office, renovation, more"
        price={<PricePill>Let's talk</PricePill>}
      />
    )}
  </div>
);

export const FlexSizeScreen = ({ showSummary = true }: { showSummary?: boolean }) => (
  <>
    <FlexTopBar step={1} />
    <div className="flex-screen-body">
      <div className="flex-screen-main">
        <p className="flex-screen-question">How much space do you need?</p>
        <p className="flex-screen-subline">Not sure? Pick the closest fit. We'll lower your rate automatically if you use less.</p>
        <FlexSizeOptions />
        <PrimaryButton>Continue</PrimaryButton>
      </div>
      {showSummary && <SummaryPanel />}
    </div>
  </>
);

export const FlexPeriodRows = ({ phone = false }: { phone?: boolean }) => (
  <div className="flex-option-stack">
    <OptionRow title="Month to month" subtitle="Cancel anytime" price={<PricePill>$200</PricePill>} />
    <OptionRow title="4+ months" subtitle="Save 12%" price={<PricePill>$176</PricePill>} />
    <OptionRow title="8+ months" subtitle="Save 20%" badge="Best value" price={<PricePill>$160</PricePill>} selected />
    {!phone && <HintBox>The longer you store, the more you save.</HintBox>}
  </div>
);

export const FlexPeriodScreen = () => (
  <>
    <FlexTopBar step={2} showStepLabel={false} />
    <div className="flex-phone-content">
      <p className="flex-screen-question">How long will you store?</p>
      <p className="flex-screen-subline">The longer you store, the more you save.</p>
      <FlexPeriodRows phone />
      <PrimaryButton fullWidth>Continue</PrimaryButton>
    </div>
  </>
);

export const FlexHeroVisual = ({ thumbnail = false }: { thumbnail?: boolean }) => (
  <div className={thumbnail ? "flex-hero-visual is-thumbnail" : "flex-hero-visual"}>
    <BrowserFrame><FlexSizeScreen showSummary={!thumbnail} /></BrowserFrame>
    {!thumbnail && <div className="flex-hero-phone"><PhoneFrame><FlexPeriodScreen /></PhoneFrame></div>}
  </div>
);

export const FlexMiniSizeScreen = () => (
  <div className="flex-mini-screen">
    <FlexTopBar step={1} />
    <div className="flex-screen-main">
      <p className="flex-screen-question">How much space do you need?</p>
      <p className="flex-screen-subline">Not sure? Pick the closest fit. We'll lower your rate automatically if you use less.</p>
      <FlexSizeOptions includeCustom={false} />
    </div>
  </div>
);

export const FlexRoundTripsScreen = () => (
  <div className="flex-round-trips">
    <div className="flex-language-grid">
      <div><span>Before</span><s>Would you like to add summons to your Flex?</s></div>
      <div><span>After</span><strong>Need us to bring your Flex back?</strong></div>
      <div><span>Before</span><s>3 Summons · 17% Discount</s></div>
      <div><span>After</span><strong>3 round trips · save 17%</strong></div>
    </div>
    <div className="flex-mini-screen flex-round-trip-card">
      <OptionRow title="3 round trips" subtitle="Save 17%" price={<PricePill>$390</PricePill>} />
      <OptionRow title="5 round trips" subtitle="Pay for 3, get 2 more" badge="Best value" price={<PricePill>$600</PricePill>} selected />
      <HintBox>Just once? A single round trip is $150.</HintBox>
    </div>
  </div>
);

export const FlexCustomQuoteScreen = () => (
  <div className="flex-mini-screen flex-custom-form">
    <p className="flex-screen-question">Let's talk about your space</p>
    <p className="flex-screen-subline">Tell us a little and a Flexpert will get back to you with a quote.</p>
    <FormField>Full name</FormField>
    <FormField>Email</FormField>
    <FormField>Phone number</FormField>
    <FormField multiline>What are you storing? (optional)</FormField>
    <PrimaryButton fullWidth>Send my request</PrimaryButton>
  </div>
);

const PhoneContent = ({ step, title, subtitle, children, action }: { step: number; title: string; subtitle?: string; children: React.ReactNode; action: string }) => (
  <PhoneFrame>
    <FlexTopBar step={step} showStepLabel={false} />
    <div className="flex-phone-content">
      <p className="flex-screen-question">{title}</p>
      {subtitle && <p className="flex-screen-subline">{subtitle}</p>}
      {children}
      <PrimaryButton fullWidth>{action}</PrimaryButton>
    </div>
  </PhoneFrame>
);

export const flexMobileScreens = [
  {
    caption: "Size as a list, price on the right.",
    screen: (
      <PhoneContent step={1} title="How much space do you need?" subtitle="We'll lower your rate if you use less." action="Continue">
        <OptionRow title="6′ × 10′" subtitle="1-bedroom home" price={<PricePill>$100/mo</PricePill>} />
        <OptionRow title="7′ × 14′" subtitle="2-bedroom home" badge="Popular" price={<PricePill>$200/mo</PricePill>} selected />
        <OptionRow title="14′ × 14′" subtitle="4-bedroom home" price={<PricePill>$300/mo</PricePill>} />
        <OptionRow title="Custom" subtitle="Let's talk" end={<span aria-hidden="true">›</span>} />
      </PhoneContent>
    ),
  },
  {
    caption: "Location with the cost difference in plain sight.",
    screen: (
      <PhoneContent step={3} title="Where should your Flex stay?" subtitle="Choose a storage location." action="Continue">
        <OptionRow title="My property" subtitle="Keep it at home" price={<PricePill>Free</PricePill>} selected />
        <OptionRow title="Certified location" subtitle="Secure Flex site" price={<PricePill>Monthly</PricePill>} />
      </PhoneContent>
    ),
  },
  {
    caption: "Optional steps keep a quiet Skip.",
    screen: (
      <PhoneContent step={5} title="Need help loading?" subtitle="Our pros can pack your Flex for you." action="Add loading help">
        <OptionRow title="One-time loading" subtitle="Professional loading team" price={<PricePill>$495</PricePill>} />
        <HintBox>Not sure yet? You can add this later.</HintBox>
        <SkipLink>Skip for now</SkipLink>
      </PhoneContent>
    ),
  },
  {
    caption: "Date and time on one screen.",
    screen: (
      <PhoneContent step={6} title="When should we deliver?" subtitle="Pick a day and an arrival window." action="Continue">
        <MiniCalendar />
        <HintBox>You'll schedule pick-up once your Flex arrives.</HintBox>
      </PhoneContent>
    ),
  },
  {
    caption: "The shortest form comes last.",
    screen: (
      <PhoneContent step={7} title="Where do you need your Flex?" action="Continue to checkout">
        <FormField>Full name</FormField>
        <FormField>Street address, city</FormField>
        <FormField>Apt, suite (optional)</FormField>
        <FormField prefilled>Zip 33131</FormField>
      </PhoneContent>
    ),
  },
];
