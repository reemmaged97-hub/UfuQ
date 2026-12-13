type Props = {
  kicker: string;
  title: string;
  lead?: string;
  id?: string;
  className?: string;
  as?: 'h2' | 'h3';
  /** Wide layout: heading on one side, lead on the other (desktop). */
  split?: boolean;
};

/** Kicker (orange rule + label), heading and optional lead. Animated by <Motion /> via data-head. */
export default function SectionHead({ kicker, title, lead, id, className = '', as: H = 'h2', split = false }: Props) {
  const kick = (
    <p className="kicker">
      <span className="kicker-line" data-kicker-line aria-hidden="true" />
      <span data-kicker-text>{kicker}</span>
    </p>
  );
  if (split) {
    return (
      <div className={`grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16 ${className}`} data-head>
        <div>
          {kick}
          <H id={id} className="h2 mt-5" data-split>
            {title}
          </H>
        </div>
        {lead && (
          <p className="lead max-w-[560px] lg:pb-1.5" data-head-lead>
            {lead}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className={className} data-head>
      {kick}
      <H id={id} className="h2 mt-5" data-split>
        {title}
      </H>
      {lead && (
        <p className="lead mt-6 max-w-[620px]" data-head-lead>
          {lead}
        </p>
      )}
    </div>
  );
}
