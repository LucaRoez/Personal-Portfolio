import { Container, Row, Col, Card } from "react-bootstrap";
import services from "../data/service-cards.json";
import { GeoAlt, Display, Wechat, Diagram3, ArrowUpRight }  from 'react-bootstrap-icons';
import "../css/Services.css";

const serviceIcons = {
  1: GeoAlt,
  2: Display,
  3: Wechat,
  4: Diagram3
};
export const Services = ({ onWhatsAppContact  }) => {
  return (
    <section id="servicios">
      <Container>
        <header className="text-center mb-4" data-reveal>
          <h2>Soluciones digitales para tu negocio</h2>
          <p>
            Desarrollo web y software adaptado
            a las necesidades de cada proyecto.
          </p>
        </header>

        <Row xs={1} lg={2} className="g-4">
          {services.map((service) => {
            const Icon = serviceIcons[service.id];

            return (
              <Col key={service.id}>
                <Card className="h-100" data-reveal>
                  <Card.Body className="p-4 service-card">
                    <span className="icon-container" aria-hidden="true">
                      {Icon && <Icon size={32} className="service-icon" />}
                    </span>
                    <p className="service-card__subtitle">{service.subtitle}</p>
                    <Card.Title as="h3">
                      {service.title}
                    </Card.Title>

                    <Card.Text>
                      {service.body}
                    </Card.Text>

                    <a href="#contacto" onClick={() => onWhatsAppContact(service.linkMessage)}>
                      {service.btn}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </Card.Body>
                </Card>
              </Col>
            )
          })}
        </Row>
        <Row className="mx-4">
          <Col xs={12} xl={9} className="last-service-message p-4 mt-4 rounded-4" data-reveal>
            <h3>¿No sabés qué solución necesitás?</h3>
            <p>Contame qué querés mejorar en tu negocio y evaluamos las opciones.</p>
            <a className="service-contact-link p-2 px-3 rounded-2" href="#contacto">Consultar por mi proyecto <ArrowUpRight size={14} className="mb-1" /></a>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Services;
