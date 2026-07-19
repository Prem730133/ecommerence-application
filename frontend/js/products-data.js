// Central Product Database containing all 20 products matching image names
window.products = [
    {
        id: 1,
        name: "Apple iPhone 15",
        price: 79999,
        category: "Electronics",
        brand: "Apple",
        image: "images/product-images/iphone.jpg",
        description: "The Apple iPhone 15 features a powerful A16 Bionic chip, 6.1-inch Super Retina XDR display, advanced dual-camera system, and all-day battery life.",
        inStock: true,
        specifications: {
            "Display": "6.1-inch Super Retina XDR",
            "Processor": "A16 Bionic Chip",
            "Storage": "128 GB / 256 GB",
            "RAM": "6 GB",
            "Camera": "48 MP + 12 MP Dual Rear",
            "Battery": "3349 mAh",
            "Operating System": "iOS 17"
        }
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        price: 124999,
        category: "Electronics",
        brand: "Samsung",
        image: "images/product-images/samsung.jpg",
        description: "Experience the peak of smartphone innovation with the Samsung Galaxy S24 Ultra, featuring an integrated S Pen, a massive 200MP camera, and next-generation Galaxy AI.",
        inStock: true,
        specifications: {
            "Display": "6.8-inch Dynamic AMOLED 2X",
            "Processor": "Snapdragon 8 Gen 3 for Galaxy",
            "Storage": "256 GB / 512 GB",
            "RAM": "12 GB",
            "Camera": "200 MP + 50 MP + 12 MP + 10 MP Quad",
            "Battery": "5000 mAh",
            "Operating System": "Android 14 with One UI 6.1"
        }
    },
    {
        id: 3,
        name: "HP Pavilion 15 Laptop",
        price: 55999,
        category: "Electronics",
        brand: "HP",
        image: "images/product-images/hp-laptop.jpg",
        description: "Power your productivity with the HP Pavilion 15 Laptop, featuring a thin design, micro-edge bezel screen, Intel Core i5 processor, and stellar battery life.",
        inStock: true,
        specifications: {
            "Processor": "Intel Core i5 12th Gen",
            "RAM": "16 GB DDR4",
            "Storage": "512 GB NVMe SSD",
            "Display": "15.6-inch Full HD IPS",
            "Graphics": "Intel Iris Xe Graphics",
            "Battery": "3-cell, 41 Wh Li-ion",
            "Operating System": "Windows 11 Home"
        }
    },
    {
        id: 4,
        name: "Dell Inspiron 15 Laptop",
        price: 62999,
        category: "Electronics",
        brand: "Dell",
        image: "images/product-images/dell-laptop.jpg",
        description: "Stay connected and get tasks done efficiently with the Dell Inspiron 15. Packed with AMD Ryzen 5 processor, high speed SSD, and a comfortable keyboard layout.",
        inStock: true,
        specifications: {
            "Processor": "AMD Ryzen 5 7530U",
            "RAM": "8 GB DDR4",
            "Storage": "512 GB SSD",
            "Display": "15.6-inch FHD Anti-Glare",
            "Graphics": "AMD Radeon Graphics",
            "Battery": "4-cell, 54 Wh Integrated",
            "Operating System": "Windows 11 Home"
        }
    },
    {
        id: 5,
        name: "Sony WH-1000XM5 Wireless Headphones",
        price: 26999,
        category: "Accessories",
        brand: "Sony",
        image: "images/product-images/sony-headphones.jpg",
        description: "Industry-leading noise cancelling wireless headphones with dual processors, 8 microphones, and premium call quality. Perfect for travel and focus.",
        inStock: true,
        specifications: {
            "Driver Size": "30mm Dome Type",
            "Frequency Response": "4Hz - 40kHz",
            "Battery Life": "Up to 30 Hours (ANC On)",
            "Charging Time": "3 Hours",
            "Connectivity": "Bluetooth 5.2 / 3.5mm Jack",
            "Weight": "250g",
            "Special Feature": "Smart Listening, Speak-to-Chat"
        }
    },
    {
        id: 6,
        name: "JBL Flip 6 Portable Bluetooth Speaker",
        price: 9999,
        category: "Accessories",
        brand: "JBL",
        image: "images/product-images/jbl-speaker.jpg",
        description: "The JBL Flip 6 delivers powerful JBL Original Pro Sound with exceptional clarity, thanks to its 2-way speaker system. Waterproof, dustproof, and portable.",
        inStock: true,
        specifications: {
            "Output Power": "20W RMS (Woofer) + 10W RMS (Tweeter)",
            "Frequency Range": "63Hz - 20kHz",
            "Battery Life": "Up to 12 Hours",
            "Waterproofing": "IP67 Waterproof and Dustproof",
            "Bluetooth Version": "Bluetooth 5.1",
            "Weight": "550g"
        }
    },
    {
        id: 7,
        name: "Apple Watch Series 9",
        price: 41999,
        category: "Accessories",
        brand: "Apple",
        image: "images/product-images/apple-watch.jpg",
        description: "The Apple Watch Series 9 is more capable, brighter, and faster. Features the powerful S9 SiP chip, double tap gesture control, and advanced health sensors.",
        inStock: true,
        specifications: {
            "Case Size": "41mm / 45mm Aluminum",
            "Display": "Always-On Retina OLED",
            "Processor": "S9 SiP with 4-Core Neural Engine",
            "Storage": "64 GB",
            "Water Resistance": "WR50 (50m Swimproof)",
            "Health Features": "ECG, Blood Oxygen, Temperature Sensing",
            "Battery Life": "Up to 18 Hours (Normal Use)"
        }
    },
    {
        id: 8,
        name: "Nike Air Max Sports Shoes",
        price: 9999,
        category: "Shoes",
        brand: "Nike",
        image: "images/product-images/nike-shoes.jpg",
        description: "Walk on air with the Nike Air Max running shoes. Engineered mesh provides breathability, while the signature Air Max bubble cushions every stride.",
        inStock: true,
        specifications: {
            "Type": "Running / Sports Shoes",
            "Upper Material": "Breathable Engineered Mesh",
            "Sole Material": "Rubber with Max Air Unit",
            "Closure": "Lace-up",
            "Weight": "310g per shoe",
            "Arch Support": "Medium"
        }
    },
    {
        id: 9,
        name: "Adidas Ultraboost Running Shoes",
        price: 14999,
        category: "Shoes",
        brand: "Adidas",
        image: "images/product-images/adidas-shoes.jpg",
        description: "Adidas Ultraboost shoes deliver comfort and responsiveness. The Boost midsole returns energy with every step, and Primeknit upper hugs your foot.",
        inStock: true,
        specifications: {
            "Type": "Premium Running Shoes",
            "Upper Material": "Primeknit+ Textile (Made with Parley Ocean Plastic)",
            "Midsole": "100% Boost Midsole",
            "Outsole": "Continental Better Rubber Outsole",
            "Fit": "Sock-like fit",
            "Weight": "330g"
        }
    },
    {
        id: 10,
        name: "Puma Sports Active T-Shirt",
        price: 1499,
        category: "Fashion",
        brand: "Puma",
        image: "images/product-images/puma-tshirt.jpg",
        description: "Stay dry and comfortable during workouts with this Puma training t-shirt. Features dryCELL moisture-wicking technology and a lightweight breathable fabric.",
        inStock: true,
        specifications: {
            "Material": "100% Polyester",
            "Technology": "dryCELL Moisture Control",
            "Fit": "Regular Fit",
            "Neckline": "Crew Neck",
            "Sleeve": "Short Sleeve",
            "Care": "Machine washable"
        }
    },
    {
        id: 11,
        name: "boAt Airdopes 131 Earbuds",
        price: 1299,
        category: "Accessories",
        brand: "boAt",
        image: "images/product-images/boat-earbuds.jpg",
        description: "Bring home the sleek boAt Airdopes 131 wireless earbuds. Features 13mm drivers for deep bass, up to 12 hours of total playback, and Insta Wake 'N Pair technology.",
        inStock: true,
        specifications: {
            "Driver Size": "13mm Dynamic Drivers",
            "Playback Time": "Up to 3 Hours per charge (Total 12 Hours)",
            "Charging Case Capacity": "650 mAh",
            "Bluetooth Version": "Bluetooth 5.0",
            "Transmission Range": "10m",
            "Water Resistance": "IPX4 Sweat and Splash Proof"
        }
    },
    {
        id: 12,
        name: "Logitech MX Master 3S Mouse",
        price: 9499,
        category: "Accessories",
        brand: "Logitech",
        image: "images/product-images/logitech-mouse.jpg",
        description: "An iconic mouse remastered. Experience ultimate precision, tactile scroll, and high speed scrolling with MagSpeed wheel, perfect for developers and designers.",
        inStock: true,
        specifications: {
            "Sensor Technology": "Darkfield High Precision",
            "Nominal Value": "1000 DPI (Adjustable up to 8000 DPI)",
            "Buttons": "7 Buttons",
            "Scroll Wheel": "MagSpeed Electromagnetic scroll wheel",
            "Battery": "Rechargeable Li-Po (500 mAh)",
            "Wireless Range": "10 meters",
            "Connectivity": "Bluetooth / Logi Bolt Receiver"
        }
    },
    {
        id: 13,
        name: "Corsair K70 Mechanical Keyboard",
        price: 11999,
        category: "Accessories",
        brand: "Corsair",
        image: "images/product-images/keyboard.jpg",
        description: "The Corsair K70 RGB PRO Mechanical Gaming Keyboard features a durable aluminum frame, cherry MX mechanical switches, and customizable dynamic RGB lighting.",
        inStock: true,
        specifications: {
            "Key Switches": "CHERRY MX Red Mechanical Switches",
            "Keyboard Backlighting": "Individually LED-lit and per-key RGB",
            "Connectivity": "Wired USB Type-A",
            "Polling Rate": "Up to 8,000Hz with AXON",
            "Matrix": "100% Anti-Ghosting with Full Key Rollover",
            "On-board memory": "8 MB (Up to 50 profiles)"
        }
    },
    {
        id: 14,
        name: "Canon EOS R100 DSLR Camera",
        price: 42999,
        category: "Electronics",
        brand: "Canon",
        image: "images/product-images/camera.jpg",
        description: "Designed for content creators, the Canon EOS R100 mirrorless camera offers excellent image quality, high-speed continuous shooting, and 4K video recording.",
        inStock: true,
        specifications: {
            "Sensor": "24.1 Megapixel APS-C CMOS Sensor",
            "Image Processor": "DIGIC 8",
            "Lens Mount": "Canon RF Mount",
            "Video Resolution": "4K UHD 24p / Full HD 60p",
            "Autofocus": "Dual Pixel CMOS AF",
            "Connectivity": "Wi-Fi & Bluetooth Built-in",
            "Weight": "356g (Body only)"
        }
    },
    {
        id: 15,
        name: "Samsung Galaxy Tab S9 FE",
        price: 36999,
        category: "Electronics",
        brand: "Samsung",
        image: "images/product-images/tablet.jpg",
        description: "Step up your productivity and creativity with the Samsung Galaxy Tab S9 FE. Features a stunning 10.9-inch display, included S Pen, and water resistance.",
        inStock: true,
        specifications: {
            "Display": "10.9-inch WQXGA TFT 90Hz",
            "Processor": "Exynos 1380",
            "Storage": "128 GB (Expandable up to 1 TB)",
            "RAM": "6 GB",
            "Camera": "8 MP Rear + 12 MP Ultra Wide Front",
            "Battery": "8000 mAh with 45W Fast Charging",
            "Durability": "IP68 Water & Dust Resistant"
        }
    },
    {
        id: 16,
        name: "Fitbit Versa 4 Smartwatch",
        price: 18999,
        category: "Accessories",
        brand: "Fitbit",
        image: "images/product-images/smartwatch.jpg",
        description: "Get better fitness results with Fitbit Versa 4. Features built-in GPS, active zone minutes, 40+ exercise modes, and 6+ days battery life.",
        inStock: true,
        specifications: {
            "Battery Life": "Up to 6 Days",
            "GPS": "Built-in GPS + GLONASS",
            "Water Resistance": "Swimproof (up to 50m)",
            "Heart Rate Tracker": "24/7 PurePulse Tracking",
            "Notifications": "Call, Text, App notifications",
            "Compatible OS": "iOS & Android"
        }
    },
    {
        id: 17,
        name: "American Tourister Travel Backpack",
        price: 1999,
        category: "Fashion",
        brand: "American Tourister",
        image: "images/product-images/backpack.jpg",
        description: "Pack everything you need in this durable, water-resistant travel backpack. Features dedicated laptop compartment and ergonomically designed padded straps.",
        inStock: true,
        specifications: {
            "Capacity": "32 Liters",
            "Material": "Water-resistant Polyester",
            "Laptop Compartment": "Fits up to 15.6-inch laptops",
            "Pockets": "3 Main compartments + 2 side bottle holders",
            "Straps": "Adjustable padded shoulder straps",
            "Warranty": "1-Year International Warranty"
        }
    },
    {
        id: 18,
        name: "Razer DeathAdder V3 Gaming Mouse",
        price: 5999,
        category: "Accessories",
        brand: "Razer",
        image: "images/product-images/gaming-mouse.jpg",
        description: "Victory takes a new shape. Refined and reforged with the aid of top esports pros, its iconic ergonomic form is now 25% lighter than its predecessor.",
        inStock: true,
        specifications: {
            "Sensor": "Focus Pro 30K Optical Sensor",
            "Max Sensitivity": "30,000 DPI",
            "Max Speed": "750 IPS",
            "Polling Rate": "8000Hz HyperPolling",
            "Switches": "Gen-3 Optical Mouse Switches (90M clicks)",
            "Weight": "59g"
        }
    },
    {
        id: 19,
        name: "LG UltraGear 27\" Gaming Monitor",
        price: 22999,
        category: "Electronics",
        brand: "LG",
        image: "images/product-images/monitor.jpg",
        description: "Immerse yourself in fluid gameplay with this LG UltraGear monitor. Featuring an IPS screen with 1ms response time, 144Hz refresh rate, and NVIDIA G-SYNC compatibility.",
        inStock: true,
        specifications: {
            "Screen Size": "27-inch",
            "Panel Type": "IPS Technology",
            "Resolution": "1920 x 1080 (FHD)",
            "Refresh Rate": "144 Hz",
            "Response Time": "1ms (GtG)",
            "Adaptive Sync": "NVIDIA G-SYNC & AMD FreeSync Premium",
            "Ports": "2x HDMI, 1x DisplayPort, Headphone Out"
        }
    },
    {
        id: 20,
        name: "HP LaserJet Pro Laser Printer",
        price: 15499,
        category: "Electronics",
        brand: "HP",
        image: "images/product-images/printer.jpg",
        description: "Get fast print speeds and easy mobile setup. This printer is built for small workteams who need reliable, high-speed black and white printing.",
        inStock: false,
        specifications: {
            "Printer Type": "Monochrome Laser Printer",
            "Print Speed": "Up to 21 pages per minute",
            "Duty Cycle": "Up to 8,000 pages monthly",
            "Connectivity": "Wi-Fi, USB 2.0, Mobile App Printing",
            "Paper Sizes": "A4, A5, A6, Envelopes",
            "Resolution": "600 x 600 dpi"
        }
    }
];
