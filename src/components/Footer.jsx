export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark border-t border-purple-accent/20 py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:gap-6 text-center md:text-left">
          {/* Top Row */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-400 text-xs sm:text-sm">
              © {currentYear} Jannah Lovelle B. Sendrijas. All Rights Reserved.
            </p>

            {/* Links */}
            <div className="flex gap-4 md:gap-8 text-xs sm:text-sm flex-wrap justify-center md:justify-start">
              <a
                href="#home"
                className="text-gray-400 hover:text-purple-light transition-colors"
              >
                Back to Top
              </a>
              {/* <a
                href="#"
                className="text-gray-400 hover:text-purple-light transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-purple-light transition-colors"
              >
                Terms of Service
              </a> */}
            </div>
          </div>

          {/* Made With Love */}
          <div className="flex justify-center md:justify-start">
            <p className="text-gray-400 text-xs sm:text-sm">
              Made with <span className="text-purple-accent">💜</span> by Jannah
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
