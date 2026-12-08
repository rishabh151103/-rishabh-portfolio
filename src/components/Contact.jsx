import { Mail, ArrowUpRight } from "lucide-react";
import "../styles/Contact.css";

const contactChannels = [
  {
    id: "01",
    name: "Email",
    detail: "rgs151103@gmail.com",
    href: "mailto:rgs151103@gmail.com",
    type: "DIRECT MESSAGE",
    mark: "mail",
    color: "mint",
    external: false,
  },
  {
    id: "02",
    name: "LinkedIn",
    detail: "linkedin.com/in/rishabh-gaur-5a9a63209",
    href: "https://www.linkedin.com/in/rishabh-gaur-5a9a63209/",
    type: "PROFESSIONAL NETWORK",
    mark: "in",
    color: "cyan",
    external: true,
  },
  {
    id: "03",
    name: "GitHub",
    detail: "github.com/rishabh151103",
    href: "https://github.com/rishabh151103",
    type: "CODE & PROJECTS",
    mark: "GH",
    color: "violet",
    external: true,
  },
];

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <header className="contact-heading">
          <div className="contact-eyebrow">
            <span className="contact-status-dot" />
            <span>05 / OUTPUT LAYER</span>
            <span className="contact-eyebrow-line" />
            <span>CONNECTION CHANNELS</span>
          </div>

          <h2>
            Let's connect.
            <span> Start a conversation.</span>
          </h2>

          <p>
            The network ends here. Choose a channel to get in touch,
            connect professionally or explore my work.
          </p>
        </header>

        <div className="contact-node-stage">
          <div className="contact-connection-line" />

          {contactChannels.map((channel) => (
            <a
              key={channel.id}
              className={`contact-node contact-node-${channel.color}`}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              aria-label={`${channel.name}: ${channel.detail}`}
            >
              <span className="contact-node-number">
                OUTPUT NODE / {channel.id}
              </span>

              <span className="contact-node-core">
                <span className="contact-node-inner">
                  {channel.mark === "mail" ? (
                    <Mail size={29} strokeWidth={1.6} />
                  ) : (
                    <span
                      className={`contact-node-monogram contact-monogram-${channel.color}`}
                    >
                      {channel.mark}
                    </span>
                  )}
                </span>
              </span>

              <span className="contact-node-name">
                {channel.name}
              </span>

              <span className="contact-node-type">
                {channel.type}
              </span>

              <span className="contact-node-detail">
                {channel.detail}
              </span>

              <span className="contact-node-action">
                {channel.external ? "OPEN PROFILE" : "SEND EMAIL"}
                <ArrowUpRight size={15} />
              </span>
            </a>
          ))}
        </div>

        <div className="contact-footer">
          <span>
            <span className="contact-status-dot" />
            THREE OUTPUT NODES / ONLINE
          </span>

          <span>
            INPUT → INTELLIGENCE → ENGINEERING → CONNECTION
          </span>
        </div>
      </div>
    </section>
  );
}

export default Contact;