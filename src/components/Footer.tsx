import { useLocation } from 'react-router-dom';

export default function Footer() {
  const location = useLocation();
  const path = location.pathname;

  let companyName = "CognitiveLabs Inc.";
  let links = [
    { label: "Kebijakan Privasi", href: "#" },
    { label: "Syarat & Ketentuan", href: "#" },
    { label: "Pusat Bantuan", href: "#" }
  ];

  if (path.startsWith('/wifi')) {
    companyName = "WiFi Me Network Services";
    links = [
      { label: "Network Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Support", href: "#" }
    ];
  } else if (path.startsWith('/memories')) {
    companyName = "Memory Test Assessment";
    links = [
      { label: "Privacy Policy", href: "#" },
      { label: "Clinical Terms", href: "#" },
      { label: "FAQ", href: "#" }
    ];
  } else if (path.startsWith('/ilussiontest')) {
    companyName = "Ilusi Optik Vision Lab";
    links = [
      { label: "Vision Health", href: "#" },
      { label: "Disclaimer", href: "#" },
      { label: "Contact", href: "#" }
    ];
  }

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start space-x-6 md:order-2">
            {links.map((link, idx) => (
              <a key={idx} href={link.href} className="text-gray-400 hover:text-gray-600 transition-colors text-sm">
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <p className="text-center text-sm text-gray-500">
              &copy; {new Date().getFullYear()} {companyName} Hak cipta dilindungi undang-undang.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
