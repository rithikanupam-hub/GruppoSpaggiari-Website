const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace Brand Name / Logo
content = content.replace(
  /<Droplets className="w-8 h-8 text-orange-500" \/>\n\s*<span className="text-2xl font-bold tracking-tighter text-white">\n\s*Bologna<span className="text-orange-500">Spurgo<\/span>\n\s*<\/span>/g,
  '<img src="/logo.png" alt="Gruppo Spaggiari" className="h-12 bg-white/90 p-1 rounded-xl shadow-lg backdrop-blur-sm" />'
);

content = content.replace(
  /<Droplets className="w-8 h-8 text-orange-500" \/>\n\s*<span className="text-2xl font-bold tracking-tighter text-white">\n\s*Bologna<span className="text-orange-500">Spurgo<\/span>\n\s*<\/span>/g,
  '<img src="/logo.png" alt="Gruppo Spaggiari" className="h-12 bg-white/90 p-1 rounded-xl shadow-lg backdrop-blur-sm" />'
); // In footer too

// Replace Phones
content = content.replace(/800123456/g, '+390522694720');
content = content.replace(/800 123 456/g, '0522 694720');

// Replace Hero Background
content = content.replace(
  /src="https:\/\/images\.unsplash\.com\/photo-1595259734744-a1d3d69d61f5\?q=80&w=2070&auto=format&fit=crop"/g,
  'src="/hero.jpg"'
);

// Replace Address
content = content.replace(
  /Via dell'Industria, 42<br \/>40138 Bologna \(BO\)/g,
  'Via del Tappezziere, 2/2<br />40138 Bologna (BO)'
);

// Replace P.IVA and Copyright
content = content.replace(
  /BolognaSpurgo S.r.l. - P.IVA 01234567890/g,
  'Gruppo Spaggiari Srl - P.IVA DUMMY_12345'
);

// Replace Hero Title & Subtitle
content = content.replace(
  /Intervento Rapido\. <br \/>\n\s*<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">\n\s*Zero Compromessi\.\n\s*<\/span>/,
  'Servizi Ambientali. <br />\n                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500">\n                  Dal 1981.\n                </span>'
);

content = content.replace(
  /Il tuo partner di fiducia per autospurgo, disostruzione reti fognarie e videoispezioni\. \n\s*Arriviamo con mezzi all'avanguardia in meno di 45 minuti, a qualsiasi ora del giorno e della notte\./,
  'Con 45 anni di esperienza, il Gruppo Spaggiari opera nel settore dei servizi ambientali con più di 100 dipendenti. Garantiamo interventi rapidi su tutto il territorio del centro e nord Italia preservando la storia dei luoghi.'
);

// Replace footer description
content = content.replace(
  /L'eccellenza nei servizi ecologici a Bologna\. Interventi rapidi, tecnologie all'avanguardia e rispetto per l'ambiente\./,
  'L\'eccellenza nei servizi ecologici nel nord e centro Italia. Interventi rapidi, tecnologie all\'avanguardia e rispetto per l\'ambiente.'
);

// Add email to footer
content = content.replace(
  /<span>Numero Verde: 0522 694720<\/span>\n\s*<\/li>/,
  '<span>Tel: 0522 694720</span>\n                </li>\n                <li className="flex items-center gap-3">\n                  <span className="w-5 h-5 flex items-center justify-center shrink-0">✉️</span>\n                  <span>info@gruppospaggiari.it</span>\n                </li>'
);

// Change orange to emerald and adjust gradients for a more vibrant, environmental look
content = content.replace(/orange-500/g, 'emerald-500');
content = content.replace(/orange-400/g, 'emerald-400');
content = content.replace(/orange-600/g, 'emerald-600');
content = content.replace(/orange-50/g, 'teal-50');
content = content.replace(/bg-orange-/g, 'bg-emerald-');
content = content.replace(/text-orange-/g, 'text-emerald-');
content = content.replace(/from-orange-/g, 'from-emerald-');
content = content.replace(/to-orange-/g, 'to-cyan-');
content = content.replace(/border-orange-/g, 'border-emerald-');
content = content.replace(/shadow-\[0_0_20px_rgba\(249,115,22,0\.4\)\]/g, 'shadow-[0_0_20px_rgba(16,185,129,0.4)]');
content = content.replace(/shadow-\[0_0_30px_rgba\(249,115,22,0\.5\)\]/g, 'shadow-[0_0_30px_rgba(16,185,129,0.5)]');
content = content.replace(/shadow-\[0_0_40px_rgba\(249,115,22,0\.7\)\]/g, 'shadow-[0_0_40px_rgba(16,185,129,0.7)]');

fs.writeFileSync('src/App.tsx', content);
console.log('Done rewriting App.tsx');
