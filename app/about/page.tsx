const awards = [
  {
    title: "2024 Henry County, GA Business of the Year",
    subtitle: "YM Hospitality",
  },
  {
    title: "2024 Presidents Award Winner",
    subtitle: "La Quinta Newnan",
  },
  {
    title: "2023 IHG Newcomer Award",
    subtitle: "Holiday Inn Express Canton",
  },
  {
    title: "2024 Torchbearer Award",
    subtitle: "Holiday Inn Express Canton",
  },
  {
    title: "Top 10 Most Improved Intent to Recommend Scores",
    subtitle: "2023 Fairfield Inn & Suites McDonough",
  },
  {
    title: "Presidents Award Winner",
    subtitle: "2023 La Quinta Inn & Suites Newnan",
  },
  {
    title: "2022 IHG Torchbearer Award",
    subtitle: "Holiday Inn Express & Suites Charlotte North",
  },
  {
    title: "2020 IHG Spirit of True Hospitality Award",
    subtitle: "Holiday Inn Express & Suites Milledgeville",
  },
  {
    title: "2018 IHG Newcomer Award",
    subtitle: "Holiday Inn Express & Suites Milledgeville",
  },
  {
    title: "2017 IHG Winning Metrics Award",
    subtitle: "Holiday Inn Express & Suites Milledgeville",
  },
  {
    title: "2017 Executive Housekeeper of the Year Region 83",
    subtitle: "Tiffany Warrior",
  },
  {
    title: "La Quinta Inn & Suites Hinesville-Ft. Stewart",
    subtitle: "",
  },
  {
    title: "2017 Taste of Henry People's Choice Award",
    subtitle: "Burger Theory, Holiday Inn & Suites Stockbridge",
  },
  {
    title: "2016 Holiday Inn Director of Sales Award Winner",
    subtitle: "Mary Bayer",
  },
  {
    title: "Holiday Inn & Suites Front Royal",
    subtitle: "",
  },
  {
    title: "2016 Director of Sales Award Winner",
    subtitle: "Carlene Baker DOS",
  },
  {
    title: "Doubletree by Hilton Orlando East-UCF",
    subtitle: "",
  },
  {
    title: "2015 Care Cup Award Winner",
    subtitle: "Doubletree by Hilton Orlando East-UCF",
  },
  {
    title: "2015 Pride Award Winner",
    subtitle: "Doubletree by Hilton Orlando East-UCF",
  },
  {
    title: "2014 & 2015 IHG Quality Excellence Award",
    subtitle: "Holiday Inn & Suites Front Royal",
  },
  {
    title: "2013 Holiday Inn General Manager of the Year",
    subtitle: "Brent Jackson",
  },
  {
    title: "Holiday Inn & Suites Front Royal",
    subtitle: "",
  },
  {
    title: "2011, 2012 & 2013 Torchbearer Award",
    subtitle: "Holiday Inn & Suites Front Royal",
  },
  {
    title: "2008 Quality Excellence Awards by Intercontinental Hotels Group",
    subtitle: "",
  },
  {
    title: "2007 & 2005 New Comer of the Year by Intercontinental Hotels Group",
    subtitle: "",
  },
  {
    title: "#1 in Guest Services",
    subtitle: "Carlson",
  },
  {
    title: "Property of the Year 2002 & 2003",
    subtitle: "La Quinta Inn & Suites",
  },
  {
    title: "#1 Balanced Scorecard 2002, 2003, 2004",
    subtitle: "La Quinta Inn & Suites",
  },
  {
    title: "2004 Best Quality Score Ever Awarded in History",
    subtitle: "La Quinta Inn & Suites",
  },
  {
    title: "Perfect Quality Score 1999, 2000, 2001, 2002, 2003",
    subtitle: "Best Western International",
  },
];

const values = [
  "Integrity",
  "Teamwork",
  "Guest First Approach",
  "Quality Assurance",
  "Continuous Preparation",
];

export default function AboutUs() {
  const loopedValues = [...values, ...values];

  return (
    <main className="about-page">
      {/* HERO */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          className="absolute inset-0 h-[400px] w-full object-cover"
          src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351948551-UITQPLBATXILK5C5VSSE/iStock-1265972146.jpg"
          alt="Hotel Exterior"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex h-[400px] items-end px-10 pb-20 sm:px-16 lg:px-20">
          <h1 className="max-w-7xl text-4xl font-normal leading-tight text-white lg:text-6xl">
            About us
          </h1>
        </div>
      </section>
      {/* MISSION */}
      <section className="bg-[#ececec] py-20 px-6 lg:px-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:justify-center lg:gap-28">
          <div className="w-full lg:w-[45%]">
            <img
              src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351948564-17G2RIPM8A316HE5X886/iStock_000014186302_XXXLarge.jpg?format=2500w"
              alt="Teamwork"
              className="w-full object-cover"
            />
          </div>

          <div className="w-full lg:w-[40%]">
            <p className="mb-6  text-black text-sm">
              Our mission is to exceed our customers' expectations through
              exceptional hospitality management services and outstanding guest
              experiences. Through integrity, teamwork, quality assurance, and
              continuous improvement, we create memorable experiences while
              delivering measurable results for our partners and guests.
            </p>
          </div>
        </div>
      </section>

      {/* VISION BANNER */}
      <section className="relative h-[420px] overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351948568-OHMVFCAWQ8IR7VLU582W/image2.jpg"
          alt="Vision"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <div className="max-w-5xl text-center text-white">
            <h2 className="mb-8 text-4xl font-light tracking-wide">
              Our Vision
            </h2>

            <p className="text-lg leading-[2.2] md:text-xl">
              We strive to build a portfolio of exceptional hospitality
              properties while maintaining a guest-first approach. Our people,
              our culture, and our commitment to excellence drive everything we
              do.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      {/* VALUES */}
      <section className="w-full bg-white py-10 overflow-hidden">
        <h2 className="text-center text-2xl md:text-3xl font-medium mb-6 text-black">
          Our Values
        </h2>

        <div className="relative w-full border-t border-b border-gray-200 py-4 overflow-hidden">
          {/* MARQUEE TRACK */}
          <div className="marquee-track">
            <div className="marquee-content">
              {values.map((item, index) => (
                <div key={index} className="item">
                  {item} <span className="dot">•</span>
                </div>
              ))}
            </div>

            {/* duplicate for seamless loop */}
            <div className="marquee-content">
              {values.map((item, index) => (
                <div key={`dup-${index}`} className="item">
                  {item} <span className="dot">•</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CSS */}
        <style>
          {`
      .marquee-track {
        display: flex;
        width: max-content;
        animation: scroll 25s linear infinite;
        will-change: transform;
      }

      .marquee-content {
        display: flex;
        white-space: nowrap;
      }

      .item {
        display: flex;
        align-items: center;
        font-size: 16px;
        color: #222;
        margin: 0 24px;
      }

      .dot {
        margin-left: 24px;
        color: #aaa;
      }

      @keyframes scroll {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(-50%);
        }
      }
    `}
        </style>
      </section>

      {/* AWARDS */}
      <section className="bg-[#1c1c1c] text-white py-20 px-6 lg:px-24">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <h2 className="text-center text-3xl md:text-4xl font-light mb-16 tracking-wide">
            Awards
          </h2>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
            {awards.map((award, index) => (
              <div key={index} className="text-center px-4">
                <h3 className="text-lg md:text-xl font-medium leading-relaxed mb-3 text-white/90">
                  {award.title}
                </h3>

                <p className="text-sm md:text-base text-white/60">
                  {award.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

const styles = {
  aboutPage: {
    background: "#f3f3f3",
    overflowX: "hidden",
  },

  hero: {
    height: "70vh",
    background:
      'url("https://images.unsplash.com/photo-1521791136064-7986c2920216") center center / cover no-repeat',
    position: "relative",
  },

  heroOverlay: {
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.25)",
    display: "flex",
    alignItems: "center",
    paddingLeft: "7%",
  },

  heroTitle: {
    color: "white",
    fontSize: "5rem",
    fontWeight: 300,
  },

  missionSection: {
    padding: "120px 8%",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "80px",
    alignItems: "center",
    background: "#f3f3f3",
  },

  missionImage: {
    width: "100%",
    height: "650px",
    objectFit: "cover",
  },

  missionHeading: {
    fontSize: "3rem",
    marginBottom: "30px",
  },

  missionParagraph: {
    fontSize: "1.2rem",
    lineHeight: 2,
    color: "#333",
    marginBottom: "20px",
  },

  visionSection: {
    background:
      'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab") center center / cover no-repeat',
    minHeight: "450px",
    position: "relative",
  },

  visionOverlay: {
    background: "rgba(0,0,0,0.55)",
    width: "100%",
    height: "100%",
    padding: "120px 10%",
  },

  visionContent: {
    maxWidth: "1200px",
    margin: "auto",
    textAlign: "center",
    color: "white",
  },

  visionHeading: {
    fontSize: "3rem",
    marginBottom: "30px",
  },

  visionParagraph: {
    fontSize: "1.3rem",
    lineHeight: 2,
  },

  valuesSection: {
    padding: "80px 0",
    textAlign: "center",
  },

  valuesHeading: {
    fontSize: "4rem",
    marginBottom: "50px",
    fontWeight: 300,
  },

  ticker: {
    overflow: "hidden",
    whiteSpace: "nowrap",
  },

  tickerTrack: {
    display: "inline-block",
    fontSize: "2rem",
  },

  awardsSection: {
    background: "#35363d",
    color: "white",
    padding: "100px 8%",
  },

  awardsHeading: {
    textAlign: "center",
    fontSize: "4rem",
    marginBottom: "80px",
    fontWeight: 300,
  },

  awardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "80px 40px",
  },

  awardCard: {
    textAlign: "center",
  },

  awardTitle: {
    fontSize: "1.7rem",
    fontWeight: 400,
    marginBottom: "25px",
    lineHeight: 1.5,
  },

  awardSubtitle: {
    color: "#d7d7d7",
    fontSize: "1rem",
  },
};
