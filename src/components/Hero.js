import { ArrowDown } from "lucide-react";
import StudyGallery from "./StudyGallery";

export default function Hero({ hero }) {
  const [first, second, emphasis] = hero.headline;
  return (
    <section aria-labelledby="headline" className="frame">
      <div className="hero-layout">
        <h1 className="display" id="headline">
          <span data-line>{first} </span>
          <span data-line>{second}<em>{emphasis}</em></span>
        </h1>
        <div data-line className="hero-aside flex items-end justify-between">
          <p>{hero.description}</p>
          <a className="scroll-link grid place-items-center" href="#studio" aria-label="Scroll to studio introduction">
            <ArrowDown size={32} strokeWidth={1.2} aria-hidden />
          </a>
        </div>
      </div>
      <StudyGallery studies={hero.studies} />
    </section>
  );
}
