import { FaInstagram, FaFacebook, FaYoutube, FaXTwitter } from "react-icons/fa6";

const socials = [
  { name: "Instagram", url: "https://instagram.com", Icon: FaInstagram },
  { name: "Facebook", url: "https://facebook.com", Icon: FaFacebook },
  { name: "YouTube", url: "https://youtube.com", Icon: FaYoutube },
  { name: "X", url: "https://x.com", Icon: FaXTwitter },
];

function Footer() {
  return (
    <footer className="footer">
      <h3>motoverse</h3>
      <p>Find your perfect ride.</p>

      <div className="socials">
        {socials.map(({ name, url, Icon }) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
            <Icon />
          </a>
        ))}
      </div>

      <small>© {new Date().getFullYear()} MotoVerse</small>
    </footer>
  );
}

export default Footer;