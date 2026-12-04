'use client';

import { Hero } from './Hero';
import { InternetPackages } from './Packages';
import { Services } from './Services';
import { Coverage } from './Coverage';
import { CustomerService } from './CustomerService';
import { Latest } from './Latest';
import { Campaign, Finale } from './Closing';
import './Home.css';

/**
 * Homepage, following the design reference's composition:
 *  1. Hero: dusk photograph with the light ribbon, headline, glass task dock
 *  2–3. Internet + packages: one composition over the house photograph, with
 *     the four FiberNet tiers as glass cards on its glass ring
 *  4. Services: "more than just internet" (ADSL, landline, business, e-services)
 *  5. Coverage: availability check by landline number
 *  6. Customer service: quick access to everyday tasks (dark panel)
 *  7. News carousel, the "Together we protect it" campaign
 *  8. Finale: first step + the four-step journey
 * All facts come from content (no invented prices or speeds).
 */
export default function Home() {
  return (
    <div className="home">
      <Hero />
      <div className="home__light">
        <InternetPackages />
        <Services />
        <Coverage />
      </div>
      <CustomerService />
      <div className="home__light home__light--tail">
        <Latest />
        <Campaign />
      </div>
      <Finale />
    </div>
  );
}
