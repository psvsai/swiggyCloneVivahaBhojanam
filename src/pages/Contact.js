
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact_con">
      <h1 className="contact_title">Contact Us</h1>

      <div className="contact_wrapper">

        {/* Contact Info */}
        <div className="contact_card">
          <h2>Corporate Office</h2>
          <p>
            Embassy TechVillage, <br />
            Outer Ring Road, <br />
            Bengaluru, Karnataka – 560103
          </p>
        </div>

        <div className="contact_card">
          <h2>Email Support</h2>
          <p>
            For help and queries, write to: <br />
            <strong>support@swiggy.in</strong>
          </p>
        </div>

        <div className="contact_card">
          <h2>Customer Care</h2>
          <p>
            Support is available through the Swiggy app for faster resolution.
          </p>
        </div>

        {/* Contact Form */}
        <div className="contact_form">
          <h2>Send Us a Message</h2>

          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>

          <button>Submit</button>
        </div>

      </div>
    </div>
  );
};

export default Contact;
