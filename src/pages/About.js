
import './About.css';

const About = () => {
  return (
    <div className="about_con">
      <h1 className="about_title">About Swiggy</h1>

      <section className="about_card">
        <h2>About Swiggy / Our Business</h2>
        <p>
          <b>Swiggy</b> is an Indian on-demand food and quick-commerce company
          that connects users to restaurants, grocery & merchant partners, and
          delivery fleet.
        </p>
      </section>

      <section className="about_card">
        <h2>Swiggy Food</h2>
        <p>
          Users can browse restaurant listings, view menus, place food orders,
          pay seamlessly, and track deliveries.
        </p>
      </section>

      <section className="about_card">
        <h2>Swiggy Instamart</h2>
        <p>
          Fast grocery & essentials delivery through dark stores and merchant
          partners.
        </p>
      </section>

      <section className="about_card">
        <h2>Swiggy Dineout</h2>
        <p>
          Discover restaurants, reserve tables, access offers, and make digital
          payments.
        </p>
      </section>

      <section className="about_card">
        <h2>Lynks Logistics</h2>
        <p>
          Logistics & transportation arm managing movement of goods and transport
          services.
        </p>
      </section>

      <section className="about_highlight">
        <h2>Overview & Positioning</h2>
        <p>
          Swiggy brands itself as a consumer-first, hyperlocal commerce platform
          focused on speed, ease, and technology.
        </p>
      </section>

      <section className="about_card">
        <h2>Business Model & Revenue</h2>
        <ul>
          <li>Restaurant commissions</li>
          <li>Delivery fees</li>
          <li>Advertising & promotions</li>
          <li>Subscription services</li>
          <li>Logistics & supply chain services</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
