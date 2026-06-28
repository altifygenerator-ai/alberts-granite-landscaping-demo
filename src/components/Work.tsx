import { galleryImages, projects } from "@/data/site";

export default function Work() {
  return (
    <section id="work" className="section section-stone">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">Recent work</p>
          <h2>Real projects, real before-and-after trust.</h2>
          <p>
            The Facebook page already has the kind of job photos homeowners want to see. This section puts that proof front and center.
          </p>
        </div>

        <div className="featured-project">
          <div className="project-image-wrap">
            <img src={projects[0].image} alt={projects[0].title} />
          </div>
          <div className="project-content">
            <p className="eyebrow">{projects[0].eyebrow}</p>
            <h3>{projects[0].title}</h3>
            <p>{projects[0].description}</p>
            <div className="project-mini-grid">
              {projects[0].images?.map((image, index) => (
                <img key={image} src={image} alt={`Vinyl fence project photo ${index + 1}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="project-card-grid">
          {projects.slice(1).map((project) => (
            <article className="project-card" key={project.title}>
              <img src={project.image} alt={project.title} />
              <div>
                <p className="eyebrow">{project.eyebrow}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="gallery-strip" aria-label="Project photo gallery">
          {galleryImages.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
      </div>
    </section>
  );
}
