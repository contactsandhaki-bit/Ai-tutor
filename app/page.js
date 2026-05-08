export default function Home() {
  const chipCards = [
    { title: "AI5", subtitle: "Powering FSD & Tesla Optimus" },
    { title: "AI6", subtitle: "Powering Tesla Optimus" },
    { title: "D3", subtitle: "Powering Space" },
    { title: "Beyond", subtitle: "...and Beyond" },
  ];

  const builderColumns = [
    {
      brand: "TESLA",
      points: [
        "Delivered 8M+ vehicles to date",
        "Launched AI-based camera-only unsupervised self-driving",
        "Designed Tesla Optimus to support large-scale production",
      ],
    },
    {
      brand: "xAI",
      points: [
        "Built first GW-scale AI training cluster",
        "Created largest coherent supercomputer",
        "Only company capable of building orbital AI compute at scale",
      ],
    },
    {
      brand: "SPACEX",
      points: [
        "Developed first reusable rockets",
        "Launches 90% of global mass to orbit",
        "Built world&apos;s most powerful rocket ever",
      ],
    },
  ];

  return (
    <main className="terafab">
      <section className="section hero">
        <video
          className="heroVideo"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          src="https://terafab.ai/media/TERAFAB_ELECTRIC_V13_WEB.mp4"
        />
        <div className="overlay" />
        <div className="content center">
          <h1 className="heroTitle">TERAFAB</h1>
          <p className="subtitle heroSubtitle">JOIN US ON OUR JOURNEY</p>
          <div className="brands heroBrands">
            <span>TESLA</span>
            <span className="divider">|</span>
            <span>xAI</span>
            <span className="divider">|</span>
            <span>SPACEX</span>
          </div>
          <div className="buttonRow">
            <button>WATCH NOW</button>
            <button className="secondary">SHARE YOUR RESUME</button>
          </div>
        </div>
      </section>

      <section className="postHero">

        <div className="postHeroMiddle">
          <p>
            Tesla, SpaceX, and xAI are launching the most epic chip-building effort
            ever - combining logic, memory and advanced packaging under one roof.
          </p>
          <p>
            Terafab will close the gap between today&apos;s chip production and the
            future&apos;s demand - a future among the stars.
          </p>
        </div>
      </section>

      <section className="section bg-civilization">
        <div className="overlay dark" />
        <div className="content leftNarrow">
          <h2>We aspire to be a galactic civilization</h2>
          <div className="kardashev">
            <span>Type I</span>
            <span>Type II</span>
            <span>Type III</span>
          </div>
        </div>
      </section>

      <section className="section bg-capacity">
        <div className="overlay dark" />
        <div className="content split">
          <div className="leftPanel">
            <h2>Scaling for massive capacity</h2>
            <div className="statCard">
              <h3>1 BILLION</h3>
              <p>Tesla Optimus robots to do the work</p>
            </div>
            <div className="statCard">
              <h3>10 MILLION</h3>
              <p>Tons of mass/year launched into orbit</p>
            </div>
            <div className="statCard">
              <h3>1 TW+</h3>
              <p>Solar power needed</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-lunar">
        <div className="overlay" />
        <div className="content">
          <h2>The next step: lunar mass drivers</h2>
          <button>WATCH NOW</button>
        </div>
      </section>

      <section className="section black">
        <div className="content wide">
          <div className="metrics">
            <span>Terafab</span>
            <span>0.5 TW current annual U.S. consumption</span>
            <span>1 TW/year Terafab output</span>
          </div>
          <h2>Producing chips for use on Earth and in space</h2>
          <div className="chipGrid">
            {chipCards.map((card) => (
              <article key={card.title} className="chipCard">
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-builders">
        <div className="overlay dark" />
        <div className="content wide">
          <h2>We&apos;re builders. We&apos;ve done the impossible before.</h2>
          <div className="buildersGrid">
            {builderColumns.map((col) => (
              <article key={col.brand} className="builderCard">
                <h3>{col.brand}</h3>
                {col.points.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sun">
        <div className="overlay heavy" />
        <div className="content leftNarrow">
          <h2>Harnessing the power of the Sun</h2>
          <ul>
            <li>Maximize utilization of the Sun&apos;s energy</li>
            <li>Produce AI chips at scale</li>
            <li>Unlock interplanetary travel</li>
          </ul>
        </div>
      </section>

      <section className="section bg-space">
        <div className="overlay dark" />
        <div className="content leftNarrow">
          <h2>Space: The only truly scalable solution for the future of AI</h2>
          <div className="costGrid">
            <div>
              <h3>Cost of compute on Earth</h3>
              <p>Power build, land, permitting, cooling, and infrastructure.</p>
            </div>
            <div>
              <h3>Cost of compute in space</h3>
              <p>Launch cost, satellite build, and operating systems.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
