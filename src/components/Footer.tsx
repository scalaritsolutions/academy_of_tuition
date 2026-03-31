import { Link } from 'react-router-dom';

export default function Footer() {
  const footerLinks = [
    { name: 'Privacy Policy', path: '#' },
    { name: 'Terms of Service', path: '#' },
    { name: 'Ofsted Registered', path: '/programs/11-plus' },
    { name: 'Contact Us', path: '/registry' },
  ];

  return (
    <footer className="w-full mt-auto bg-surface-container py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col items-center md:items-start">
        <span className="text-sm font-bold text-primary mb-2 font-headline uppercase tracking-tighter">Academy of Tuition</span>
        <p className="font-inter text-[10px] uppercase tracking-widest text-slate-500">© 2023 Academy of Tuition. Excellence in Harrow.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {footerLinks.map((link) => (
          <Link 
            key={link.name}
            to={link.path}
            className="font-inter text-xs uppercase tracking-widest text-slate-500 hover:text-primary underline decoration-secondary transition-opacity" 
          >
            {link.name}
          </Link>
        ))}
      </div>
    </footer>
  );
}
