export default function Services() {
    const services = [
        {
            id: 1,
            img: '/imgs/employees.svg',
            alt: 'Verified developers',
            title: 'Verified profiles',
            desc: 'AugmntX vets profiles rigorously — the best candidates are handpicked by our experts.'
        },
        {
            id: 2,
            img: '/imgs/paper-plane.svg',
            alt: 'Fast onboarding',
            title: 'Fast onboarding',
            desc: "Get a developer working on your project within 2 to 3 business days."
        },
        {
            id: 3,
            img: '/imgs/globe-2.svg',
            alt: 'Effortless scaling',
            title: 'Effortless scaling',
            desc: 'With our large talent pool, you can scale your team quickly and efficiently.'
        }
    ];

    return (
    <section className="services" aria-labelledby="services-heading">
        <div className="services-grid container">
            {services.map((s) => (
            <article key={s.id} className="service-card" tabIndex="0" aria-labelledby={`svc-${s.id}-title`}>
                <div className="service-media" aria-hidden="true">
                    <img src={s.img} alt={s.alt} />
                </div>
                <div className="services-info">
                    <h3 id={`svc-${s.id}-title`} className="service-title">{s.title}</h3>
                    <p className="service-desc">{s.desc}</p>
                </div>
            </article>
            ))}
        </div>
    </section>
    );
}