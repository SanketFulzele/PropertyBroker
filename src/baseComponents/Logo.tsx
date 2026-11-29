import logoDark from "../assets/logo.png";
import logoLight from "../assets/logo-light.png";
import "../styles/logo.css";

// tone="dark"  → for light backgrounds (navy text + full-colour emblem)
// tone="light" → for dark backgrounds (white text + light emblem)
const Logo = ({
  size = "md",
  tone = "dark",
  style = {},
}: {
  size?: "sm" | "md" | "lg";
  tone?: "dark" | "light";
  style?: React.CSSProperties;
}) => {
  const dimensions = {
    sm: { img: 40, text: 15 },
    md: { img: 40, text: 18 },
    lg: { img: 62, text: 22 },
  };
  const { img, text } = dimensions[size];

  return (
    <div className={`pb-logo pb-logo--${size}`} style={style}>
      <img
        className="pb-logo-img"
        src={tone === "light" ? logoLight : logoDark}
        alt="Property Broker Nagpur logo"
        height={img}
        style={{ height: img, width: "auto" }}
      />
      <span
        className="pb-logo-text"
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: text,
          fontWeight: 700,
          color: tone === "light" ? "#ffffff" : "#1a3c5e",
        }}
      >
        Property Broker Nagpur
      </span>
    </div>
  );
};

export default Logo;
