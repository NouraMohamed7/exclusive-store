import { useState } from "react";
import "./contact.css";
import CreateContact from "../../Apis/Contact";
import { useLocation, Link } from "react-router-dom";
import { FiPhone, FiMail } from "react-icons/fi";
import { DEMO_MODE } from "../../config";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const location = useLocation();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!emailRegex.test(email)) newErrors.email = "Email is invalid";
    if (!phone.trim()) newErrors.phone = "Phone is required";
    if (!message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      if (DEMO_MODE) {
        setSuccess(
          "Demo mode: your message was not sent anywhere. The team's API is offline and this page has no server behind it."
        );
        return;
      }
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
    
        if (!token) {
          setSuccess("You must be logged in to send a message.");
          setLoading(false);
          return;
        }

        const response = await CreateContact(
          { userName: name, email, phone, message },
          token
        );

        if (response.success === "success") {
          setSuccess("Message sent successfully!");
          setName("");
          setEmail("");
          setPhone("");
          setMessage("");
          setErrors({});
        } else {
          setSuccess(response.message || "Failed to send message.");
        }
      // eslint-disable-next-line no-unused-vars
      } catch (error) {
        setSuccess("Error connecting to server.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="contact-wrapper">
      <div className="pageHeading py-5 d-flex w-25 ">
        <Link to="/" className=" me-1">
          Home
        </Link>
        <span className="active ">{location.pathname}</span>
      </div>

      <div className="contact-container">
          <div className="left">
            <div className="card">
              <div className="icon-circle">
                <FiPhone />
              </div>
              <div className="card-content">
                <h4>Support</h4>
                <p>
                  This is a demo build. There is no support desk and no phone
                  line behind it, so the form below will not reach anyone.
                </p>
              </div>
            </div>

            <div className="card">
              <div className="icon-circle">
                <FiMail />
              </div>
              <div className="card-content">
                <h4>The real project</h4>
                <p>
                  The contact form is wired to the team&apos;s API, which is
                  offline right now. The code for both sides is on GitHub.
                </p>
              </div>
            </div>
          </div>

          <div className="right">
            <div className="form-card">
              <form onSubmit={handleSubmit}>
                <div className="field1">
                  <input
                    type="text"
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && <p className="error">{errors.name}</p>}

                  <input
                    type="email"
                    placeholder="Your Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <p className="error">{errors.email}</p>}

                  <input
                    type="text"
                    placeholder="Your Phone *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  {errors.phone && <p className="error">{errors.phone}</p>}
                </div>

                <textarea
                  placeholder="Your Message *"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
                {errors.message && <p className="error">{errors.message}</p>}

                <button type="submit" disabled={loading}>
                  {loading ? "Sending..." : "Send Message"}
                </button>
                {success && <p className="success">{success}</p>}
              </form>
            </div>
          </div>
      </div>
    </div>
  );
}
