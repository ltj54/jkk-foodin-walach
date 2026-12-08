export default function Home() {
  return (
    <>
      <a className="skip" href="#innhold">Gå til hovedinnhold</a>
      <header className="site-header">
        <div className="wrap topbar">
          <a className="brand" href="#topp">JKK FoodIn</a>
          <nav aria-label="Hovedmeny"><a href="#kaffen">Kaffen</a><a href="#om">Om oss</a></nav>
        </div>
      </header>
      <main className="wrap" id="innhold" tabIndex={-1}>
        <section className="intro" aria-labelledby="overskrift">
          <div>
            <p className="eyebrow">Nettsideskisse</p>
            <h1 id="overskrift">Kaffe fra Polen</h1>
            <p>JKK FoodIn importerer kaffe fra det familiedrevne brenneriet Momentum Coffee til Norge.</p>
            <a className="jump" href="#kaffen">Se hvordan kaffen kan vises <span aria-hidden="true">↓</span></a>
          </div>
          <aside className="note">Dette er et visuelt forslag. Det er ikke mulig å bestille eller betale her.</aside>
        </section>
        <section className="section" id="kaffen" aria-labelledby="kaffe-tittel">
          <h2 id="kaffe-tittel">Kaffeutvalget</h2>
          <p>Fire kaffer, med plass til egne bilder, posestørrelser og priser når de er klare.</p>
          <ul className="range">
            {[1, 2, 3, 4].map((position) => <li key={position}>Plass til kaffe {position}</li>)}
          </ul>
        </section>
        <section className="section about" id="om" aria-labelledby="om-tittel">
          <h2 id="om-tittel">Om JKK FoodIn</h2>
          <p>JKK FoodIn er den norske importøren og distributøren. Momentum Coffee er merket på kaffen.</p>
        </section>
      </main>
      <footer className="wrap footer">JKK FoodIn · Utkast til gjennomgang</footer>
    </>
  );
}
