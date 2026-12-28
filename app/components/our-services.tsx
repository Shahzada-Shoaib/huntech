const services = [
  ["✳", "AI Agents & Automation", "Build AI assistants and automate repetitive work across your tools."],
  ["◫", "Custom Software Solutions", "Build internal platforms and tools around the way your team works."],
  ["⌘", "Web Development", "Build responsive websites, e-commerce stores and web applications."],
  ["▯", "App Development", "Design and develop mobile apps for iOS and Android."],
  ["↗", "Digital Marketing", "Reach your audience through SEO, paid campaigns and content."],
  ["◈", "UI/UX Design", "Turn product ideas into prototypes, accessible interfaces and design systems."],
];

export function OurServices() {
  return (
    <section id="services" className="dark services" aria-labelledby="services-title">
      <div className="wrap section">
        <h2 id="services-title">Our services.</h2>
        <ul className="service-grid">
          {services.map(([symbol, title, description]) => (
            <li className="service-card" key={title}>
              <span className="service-symbol" aria-hidden="true">{symbol}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
