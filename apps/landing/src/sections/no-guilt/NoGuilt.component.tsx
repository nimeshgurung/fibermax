import './no-guilt.styles.css';

export function NoGuilt() {
  return (
    <section className="story no-guilt" aria-labelledby="no-guilt-title">
      <img className="no-guilt__max" src="/mascot/joy.webp" alt="" />
      <h2 id="no-guilt-title">Any amount counts.</h2>
      <p className="lead">Some days are toast days. Max never tells you off.</p>
      <p className="no-guilt__line">
        One handful of plants still feeds your microbes, and Max is glad of every bite.
      </p>
    </section>
  );
}
