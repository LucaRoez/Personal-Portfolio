import { Col, Container, Row } from "react-bootstrap";
import CarouselModule from "react-multi-carousel";
import services from "../data/services-banner.json";
import "../css/Banner.css";
import "react-multi-carousel/lib/styles.css";

const serviceImages = import.meta.glob("../assets/images/services/*", {
    eager: true,
    query: "?url",
    import: "default"
});

const carouselBreakpoints = {
    desktop: { breakpoint: { max: 3000, min: 1200 }, items: 1, slidesToSlide: 1 },
    tablet: { breakpoint: { max: 1200, min: 768 }, items: 1, slidesToSlide: 1 },
    mobile: { breakpoint: { max: 768, min: 0 }, items: 1, slidesToSlide: 1 }
};

const Carousel = CarouselModule.default;

export const Banner = () => (
  <section className="featured-services" aria-label="Servicios destacados" data-reveal>
    <Container fluid className="px-0">
        <Row className="g-0">
            <Col xs={12} className="px-0">
                <Carousel
                    responsive={carouselBreakpoints}
                    infinite
                    autoPlay={true}
                    interval={6000}
                    swipeable
                    draggable
                    className="featured-services__carousel"
                    itemClass="featured-services__carousel-item"
                >
                {
                    services.map((service) => {
                        const imageUrl = serviceImages[`../assets/images/services/${service.src}`];

                        return (
                            <article className="featured-services__slide" key={service.id}>
                            {
                                imageUrl && (
                                    <img
                                        className="featured-services__image"
                                        src={imageUrl}
                                        alt={service.alt}
                                        style={{ objectPosition: service.objectPosition || "center" }}
                                    />
                                )
                            }
                            <div className="featured-services__copy">
                                <h2 className="featured-services__title">{service.title}</h2>
                                <p className="featured-services__description">{service.body}</p>
                                <a className="featured-services__cta" href="#contacto">
                                  {service.btn}
                                </a>
                            </div>
                            </article>
                        );
                    })
                }
                </Carousel>
            </Col>
        </Row>
    </Container>
  </section>
);

export default Banner;
