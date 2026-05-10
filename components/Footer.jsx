import { Camera, Music2, PlayCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div>
            <p className="footer-logo">EliteFit Pro</p>
            <p className="footer-tagline">
              Your vision. Our creation. Transform your life.
            </p>
          </div>
          <div className="social-icons">
            <a href="#" aria-label="Instagram">
              <Camera size={24} />
            </a>
            <a href="#" aria-label="TikTok">
              <Music2 size={24} />
            </a>
            <a href="#" aria-label="YouTube">
              <PlayCircle size={24} />
            </a>
          </div>
        </div>
        <p className="footer-copyright">
          © 2025 EliteFit Pro. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
