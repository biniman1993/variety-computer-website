import { Laptop, Monitor, Network, Printer, Server } from 'lucide-react';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react';
import allInOneImage from '@/assets/optimized/all-in-one-pcs.jpg';
import accessoriesImage from '@/assets/assesory.webp';
import businessPcImage from '@/assets/optimized/business-pcs.jpg';
import computersImage from '@/assets/desk2.jpg';
import desktopImage from '@/assets/desktop/desk1.webp';
import displayImage from '@/assets/optimized/display.jpg';
import laptopBigImage from '@/assets/laptop/laptop big.webp';
import miniPcImage from '@/assets/optimized/mini-pcs.jpg';
import wifiImage from '@/assets/network/WIFI.jpeg';
import officeComputerImage from '@/assets/office.webp';
import printersImage from '@/assets/printer/printers.jpeg';
import serverPhoto from '@/assets/server/server.jpeg';
import workstationImage from '@/assets/optimized/workstations.jpg';

interface ProductItem {
  name: string;
  description: string;
  image: string;
}

interface ProductCategory {
  label: string;
  icon: ComponentType<LucideProps>;
  image: string;
  title: string;
  description: string;
  items: ProductItem[];
}

const laptopImage = laptopBigImage;
const businessLaptopImage = 'https://images.pexels.com/photos/8512444/pexels-photo-8512444.jpeg?auto=compress&cs=tinysrgb&w=900';
const professionalLaptopImage = 'https://images.pexels.com/photos/5668862/pexels-photo-5668862.jpeg?auto=compress&cs=tinysrgb&w=900';
const highPerformanceLaptopImage = 'https://images.pexels.com/photos/34803991/pexels-photo-34803991.jpeg?auto=compress&cs=tinysrgb&w=900';
const studentLaptopImage = 'https://images.pexels.com/photos/16420237/pexels-photo-16420237.jpeg?auto=compress&cs=tinysrgb&w=900';
const premiumLaptopImage = 'https://images.pexels.com/photos/32966915/pexels-photo-32966915.jpeg?auto=compress&cs=tinysrgb&w=900';
const twoInOneLaptopImage = 'https://images.pexels.com/photos/11833894/pexels-photo-11833894.jpeg?auto=compress&cs=tinysrgb&w=900';
const gamingLaptopImage = 'https://images.pexels.com/photos/19012049/pexels-photo-19012049.jpeg?auto=compress&cs=tinysrgb&w=900';
const laptopAccessoriesImage = 'https://images.pexels.com/photos/18505411/pexels-photo-18505411.jpeg?auto=compress&cs=tinysrgb&w=900';
const laserPrinterImage = 'https://images.pexels.com/photos/7014408/pexels-photo-7014408.jpeg?auto=compress&cs=tinysrgb&w=900';
const inkjetPrinterImage = 'https://images.pexels.com/photos/23534017/pexels-photo-23534017.jpeg?auto=compress&cs=tinysrgb&w=900';
const multifunctionPrinterImage = 'https://images.pexels.com/photos/9574509/pexels-photo-9574509.jpeg?auto=compress&cs=tinysrgb&w=900';
const copierImage = 'https://images.pexels.com/photos/3791246/pexels-photo-3791246.jpeg?auto=compress&cs=tinysrgb&w=900';
const largeFormatPrinterImage = 'https://images.pexels.com/photos/37340079/pexels-photo-37340079.jpeg?auto=compress&cs=tinysrgb&w=900';
const scannerImage = 'https://images.pexels.com/photos/6044961/pexels-photo-6044961.jpeg?auto=compress&cs=tinysrgb&w=900';
const printerImage = printersImage;
const networkImage = wifiImage;
const serverImage = serverPhoto;
const computerImage = computersImage;

const categories: ProductCategory[] = [
  {
    label: 'Computers', icon: Monitor, image: computerImage, title: 'Modern Computers',
    description: 'Powerful, reliable and efficient computers designed to support modern businesses, offices and professional workloads.',
    items: [
      { name: 'Desktop Computers', description: 'Reliable business desktops for offices.', image: desktopImage },
      { name: 'Business PCs', description: 'Powerful and dependable systems for workplaces.', image: businessPcImage },
      { name: 'All-in-One PCs', description: 'Space-saving computing for modern offices.', image: allInOneImage },
      { name: 'Workstations', description: 'High-performance systems for demanding workloads.', image: workstationImage },
      { name: 'Mini PCs', description: 'Compact and efficient business solutions.', image: miniPcImage },
      { name: 'Professional Displays', description: 'Quality displays for productive work.', image: displayImage },
      { name: 'Accessories', description: 'Essential peripherals for complete setups.', image: accessoriesImage },
      { name: 'Office Computers', description: 'Reliable systems for everyday business.', image: officeComputerImage },
    ],
  },
  {
    label: 'Laptops', icon: Laptop, image: laptopImage, title: 'Modern Laptops',
    description: 'Discover flexible and dependable laptops designed for business, education, professional work and high-performance computing.',
    items: [
      { name: 'Business Laptops', description: 'Reliable laptops designed for everyday productivity.', image: businessLaptopImage },
      { name: 'Professional Laptops', description: 'Powerful performance for demanding workloads.', image: professionalLaptopImage },
      { name: 'High-Performance Laptops', description: 'Advanced power for intensive multitasking.', image: highPerformanceLaptopImage },
      { name: 'Student Laptops', description: 'Practical devices for learning and study.', image: studentLaptopImage },
      { name: 'Premium Laptops', description: 'Lightweight designs combining power and quality.', image: premiumLaptopImage },
      { name: '2-in-1 Laptops', description: 'Laptop productivity with tablet convenience.', image: twoInOneLaptopImage },
      { name: 'Gaming Laptops', description: 'High-performance systems for graphics-intensive work.', image: gamingLaptopImage },
      { name: 'Laptop Accessories', description: 'Essentials to complete your laptop setup.', image: laptopAccessoriesImage },
    ],
  },
  {
    label: 'Printers', icon: Printer, image: printerImage, title: 'Printers',
    description: 'Smart document solutions that help businesses print, scan, copy and manage documents efficiently.',
    items: [
      { name: 'Laser Printers', description: 'Fast and reliable printing for business needs.', image: laserPrinterImage },
      { name: 'Inkjet Printers', description: 'Quality color printing for offices and education.', image: inkjetPrinterImage },
      { name: 'Multifunction Printers', description: 'Print, scan, copy, and manage documents.', image: multifunctionPrinterImage },
      { name: 'Heavy-Duty Copiers', description: 'High-volume printing for demanding workplaces.', image: copierImage },
      { name: 'Large Format Printers', description: 'Professional printing for graphics and designs.', image: largeFormatPrinterImage },
      { name: 'Scanners', description: 'Reliable scanning for efficient digital workflows.', image: scannerImage },
    ],
  },
  {
    label: 'Networking', icon: Network, image: networkImage, title: 'Networking',
    description: 'Build secure, reliable and scalable network infrastructure with professional networking equipment.',
    items: [
      { name: 'Network Switches', description: 'Reliable connectivity for business infrastructure.', image: networkImage },
      { name: 'Routers', description: 'Secure network connectivity for organizations.', image: networkImage },
      { name: 'Wireless Access Points', description: 'Reliable Wi-Fi for modern workplaces.', image: networkImage },
      { name: 'Firewalls & Security', description: 'Protection for your business infrastructure.', image: networkImage },
      { name: 'Network Racks & Accessories', description: 'Organized equipment for professional installations.', image: networkImage },
      { name: 'Structured Cabling', description: 'Efficient cabling for dependable connectivity.', image: networkImage },
    ],
  },
  {
    label: 'Servers', icon: Server, image: serverImage, title: 'Servers',
    description: 'Scalable computing and infrastructure solutions designed for secure, reliable and efficient business operations.',
    items: [
      { name: 'Tower Servers', description: 'Flexible servers for growing organizations.', image: serverImage },
      { name: 'Rack Servers', description: 'Space-efficient performance for data centers.', image: serverImage },
      { name: 'Storage Servers', description: 'Dependable capacity for critical business data.', image: serverImage },
      { name: 'Backup Systems', description: 'Resilient solutions for business continuity.', image: serverImage },
      { name: 'Server Racks', description: 'Professional infrastructure for organized deployments.', image: serverImage },
      { name: 'UPS & Power Protection', description: 'Keep essential systems running with confidence.', image: serverImage },
    ],
  },
];

export function ProductsSection() {
  return (
    <section id="products-range" className="overflow-hidden bg-[#f8fafc] py-12 text-[#112746] sm:py-16">
      <span className="mb-6 block h-px w-full bg-black" aria-hidden="true" />
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center reveal-up">
          <h2 className="text-[34px] font-extrabold tracking-[-0.06em] sm:text-[48px]">Explore Our Product Range</h2>
          <p className="mx-auto mt-3 max-w-[650px] text-[15px] leading-7 text-[#7287a1]">High-quality technology from trusted brands to meet your business needs.</p>
        </div>

        <div className="mt-12 grid gap-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.label} className="scroll-mt-24">
                <div className="mb-5 flex items-center justify-center gap-3">
                  <span className="h-8 w-1 rounded-full bg-[#ff4500]" />
                  <h3 className="text-[26px] font-extrabold tracking-[-0.04em] text-[#112746] sm:text-[32px]">{category.title}</h3>
                </div>
                <div className="grid gap-5 lg:grid-cols-[minmax(300px,0.78fr)_1.5fr]">
                  <div className="product-feature-card group reveal-left">
                    <img src={category.image} alt={category.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,20,48,0.04)_20%,rgba(3,18,51,0.98)_100%)]" />
                    <div className="relative z-10 mt-auto p-7 text-white sm:p-8">
                      <span className="product-feature-icon"><Icon size={27} /></span>
                      <h4 className="mt-4 text-[29px] font-extrabold tracking-[-0.04em]">{category.title}</h4>
                      <span className="mt-3 block h-[3px] w-32 rounded-full bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
                      <p className="mt-4 max-w-[310px] text-[15px] leading-7 text-white/85">{category.description}</p>
                    </div>
                  </div>
                  <div className="product-grid">
                    {category.items.map((item, index) => (
                      <article key={item.name} className="product-item reveal-up" style={{ animationDelay: `${index * 55}ms` }}>
                        <div className="product-item-image"><img src={item.image} alt={item.name} loading="lazy" decoding="async" /></div>
                        <div className="min-w-0 text-left">
                          <h4 className="text-[15px] font-extrabold leading-5 text-[#112746]">{item.name}</h4>
                          <p className="mt-2 text-[13px] leading-5 text-[#70859f]">{item.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
