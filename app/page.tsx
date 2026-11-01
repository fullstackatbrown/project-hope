import Image from 'next/image';
import Header from "@/components/Header";

import teamImage from '../public/team-image-1.png'

export default function Home() {
  return (
    <div className="page-home">
      <Header />
      <div className="home-top-gradient"></div>
      <div className="home-section home-section-1">
        <div className="home-section-1-text">
          <h1>HOPE at Brown</h1>
          <p>Housing Opportunities for People Everywhere (HOPE) is a student-run organization at Brown University working to fight for housing justice in Providence and Rhode Island.</p>
          <button>Learn More About Us</button>
        </div>
        <div className="home-team-image">
          <Image
            src={teamImage}
            alt="HOPE Team"
            priority
          />
          <div className="home-team-image-filter"></div>
        </div>
      </div>
      <div className="home-section home-section-2">
        <h1>Our Mission</h1>
      </div>
    </div>
  );
}