// src/components/Contact.jsx

import "../styles/Contact.css";

function Contact() {

  return (

    <section className="contact" id="contact">

      <h2>Contact Us</h2>

      <div className="contact-container">

        {/* LEFT INFO */}

        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            📞 9343388779 | 6363438074
          </p>

          <p>
            📧 info@hindustancrane.com
          </p>

          <p>
            📍 No 3/1, Near 1st Stage Signal & Above Vidya Kendra School,
            Sri Muneshwara Industrial Estate, Ward No 38,
            Tumkur Road, Peenya, Bangalore-560058, Karnataka
          </p>

          

        </div>

        {/* CONTACT FORM */}

        <form
          action="https://formsubmit.co/hindustancraneservice@gmail.com"
          method="POST"
          className="contact-form"
        >

          {/* DISABLE CAPTCHA */}

          <input
            type="hidden"
            name="_captcha"
            value="false"
          />

          {/* SUCCESS PAGE */}

          <input
            type="hidden"
            name="_next"
            value="http://localhost:5173/"
          />

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>

  );
}

export default Contact;