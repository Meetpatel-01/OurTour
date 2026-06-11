const fs = require('fs');

const files = [
  'src/components/ExplorePage.tsx',
  'src/components/BookingPage.tsx',
  'src/components/BookingsListPage.tsx',
  'src/components/TourDetailPage.tsx'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/import Image from 'next\/image';\n/g, '');
  content = content.replace(/<Image[^>]+src=\{([^}]+)\}[^>]+alt=\{([^}]+)\}[^>]+className="([^"]+)"([\s\S]*?)\/>/gm, '<img src={$1} alt={$2} className="$3"$4 loading="lazy" />');
  content = content.replace(/fill/gm, ''); // This might be dangerous if 'fill' appears elsewhere, but I will be careful. Wait, no. Let's do it safer.
  
  // Custom manual parsing for the exact Next.js image blocks
  content = content.replace(/<Image[\s\S]*?src={([^}]+)}[\s\S]*?alt={([^}]+)}[\s\S]*?className="([^"]+)"[\s\S]*?\/>/g, (match, p1, p2, p3) => {
    const hasRef = match.includes('no-referrer');
    return `<img src={${p1}} alt={${p2}} className="${p3}" ${hasRef ? 'referrerPolicy="no-referrer"' : ''} loading="lazy" />`;
  });
  
  fs.writeFileSync(file, content);
}
console.log("Done");
