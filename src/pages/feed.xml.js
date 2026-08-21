import rss from '@astrojs/rss';
import site from '../../data/site.json';

export async function GET() {
  const items = [
    {
      title: "Pixel 9 Pro GrapheneOS Review & Hardware Attestation Analysis",
      description: "Deep dive into Pixel 9 Pro running GrapheneOS with ARMv9 Memory Tagging Extension (MTE) and Titan M2 secure element attestation.",
      pubDate: new Date('2025-02-15'),
      link: '/devices/pixel-9-pro',
    },
    {
      title: "Pixel 8a GrapheneOS & CalyxOS Technical Evaluation",
      description: "Evaluating Pixel 8a as the mid-range standard for hardened mobile security and long-term OS support.",
      pubDate: new Date('2025-02-10'),
      link: '/devices/pixel-8a',
    },
    {
      title: "Fairphone 5 Security & Repairability Analysis",
      description: "Critical evaluation of Fairphone 5 with /e/OS and CalyxOS: Kernel patch commitment vs 10-year repairability claims.",
      pubDate: new Date('2025-02-01'),
      link: '/devices/fairphone-5',
    },
    {
      title: "Android Verified Boot (AVB 2.0) & OEM Root of Trust Keys",
      description: "How bootloader locking with custom keys prevents evil-maid attacks and physical storage extraction.",
      pubDate: new Date('2025-01-20'),
      link: '/concepts/verified-boot',
    },
    {
      title: "Baseband Isolation & Cellular Network Security Myths",
      description: "Separating reality from marketing: PCIe memory mapping, IOMMU protection, and why Airplane Mode isn't a Faraday cage.",
      pubDate: new Date('2025-01-15'),
      link: '/concepts/baseband-isolation',
    },
    {
      title: "Sandboxed Google Play Services vs microG Security Comparison",
      description: "Analyzing GrapheneOS unprivileged sandboxed Google Play architecture vs signature spoofing microG implementations.",
      pubDate: new Date('2025-01-10'),
      link: '/concepts/sandboxed-play-services',
    },
  ];

  return rss({
    title: site.site_title,
    description: site.description,
    site: site.site_url,
    items,
    customData: `<language>en-us</language>`,
  });
}
