export function Introduction({ text }) {
  return (
    <section id="studio" className="frame block-grid section-space" data-reveal>
      <h2 className="eyebrow">Studio</h2>
      <p className="statement display">{text}</p>
    </section>
  );
}

export function Practice({ services }) {
  return (
    <section id="practice" className="frame block-grid ruled section-space">
      <h2 className="eyebrow" data-reveal>Practice areas</h2>
      <ol>
        {services.map((name, index) => (
          <li className="practice-row flex items-baseline" key={name} data-reveal>
            <span className="index">{String(index + 1).padStart(2, "0")}</span>
            <span className="display">{name}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PhotographyPlaceholder({ label }) {
  return (
    <figure className="placeholder relative overflow-hidden">
      <svg viewBox="0 0 700 500" fill="none" stroke="currentColor" strokeWidth="0.85"
        className="w-full" aria-hidden>
        <path d="M0 340L442 137L700 245M0 395L274 269L525 377L700 301M442 0V500M274 0V500M525 0V500" opacity=".35" strokeDasharray="5 5" />
        <path d="M91 298L442 137L614 209L266 369Z" fill="#f8f6ef" />
        <path d="M91 298V315L266 387V369ZM266 369L614 209V226L266 387Z" fill="#cdc6b7"/>
        <path d="M144 174L306 100V265L144 339Z" fill="#f8f6ef" />
        <path d="M144 174L133 169L294 95L306 100M133 169V334L144 339" fill="#c4bcac"/>
        <path d="M354 93L516 161V271L354 203Z" fill="#d2c9b9"/>
        <path d="M354 93L365 88L527 156L516 161M516 271L527 266V156" fill="#f8f6ef"/>
        <path d="M214 177L468 60L640 132L389 249Z" fill="#f8f6ef"/>
        <path d="M214 177V191L389 263V249ZM389 249L640 132V146L389 263Z" fill="#c4bcac"/>
        <path d="M389 263V440M214 191V353M640 146V282" strokeDasharray="4 5" />
      </svg>
      <figcaption className="absolute bottom-5 left-6">{label}</figcaption>
    </figure>
  );
}

export function Work({ work }) {
  return (
    <section id="work" className="bg-stone">
      <div className="frame work-layout section-space grid items-center">
        <div data-reveal>
          <h2 className="display subheading">{work.title}</h2>
          <p className="body-copy">{work.text}</p>
        </div>
        <div data-reveal><PhotographyPlaceholder label={work.placeholder} /></div>
      </div>
    </section>
  );
}

export function About({ about }) {
  return (
    <section id="about" className="frame block-grid section-space" data-reveal>
      <h2 className="eyebrow">About</h2>
      <div>
        <p className="display statement">{about.description}</p>
        <dl className="mt-12 flex flex-wrap gap-x-24 gap-y-6 text-lg">
          <div><dt>Founded</dt><dd>{about.founded}</dd></div>
          <div><dt>Founders</dt><dd>{about.founders.join(" & ")}</dd></div>
        </dl>
      </div>
    </section>
  );
}
