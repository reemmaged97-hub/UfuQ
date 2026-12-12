type Props = {
  kicker: string;
  title: string;
  lead?: string;
  id?: string;
  className?: string;
  as?: 'h2' | 'h3';
  onNavy?: boolean;
};

/** Kicker (brushed line + blue label), heading and optional lead. Animated by <Motion /> via data-head. */
export default function SectionHead({ kicker, title, lead, id, className = '', as: H = 'h2' }: Props) {
  return (
    <div className={className} data-head>
      <p className="kicker">
        <span className="kicker-line" data-kicker-line aria-hidden="true" />
        <span data-kicker-text>{kicker}</span>
      </p>
      <H id={id} className="h2 mt-4" data-split>
        {title}
      </H>
      {lead && (
        <p className="lead mt-5 max-w-[640px]" data-head-lead>
          {lead}
        </p>
      )}
    </div>
  );
}
