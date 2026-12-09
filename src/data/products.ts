
export interface PharmacyProduct {
    id: string;
    slug: string;
    name: string;
    category: string;
    price: number;
    description: string;
    longDescription: string;
    imageLabel: string;
    icon: string;
    inStock: boolean;
    featured: boolean;
    prescriptionRequired: boolean;
    packSize: string;
    benefits: string[];
}

export const productCategories = [
    "All Products",
    "Medicines",
    "Personal Care",
    "Vitamins & Supplements",
    "First Aid",
    "Healthcare Essentials",
];

export const products: PharmacyProduct[] = [
    {
        id: "P001",
        slug: "paracetamol-tablets",
        name: "Paracetamol Tablets",
        category: "Medicines",
        price: 150,
        description: "Everyday pain relief product. Check the pack for usage information.",
        longDescription:
            "Paracetamol is a commonly used medicine for pain and fever. Always follow the product label and seek advice from a qualified healthcare professional when needed.",
        imageLabel: "Pain Relief",
        icon: "pill",
        inStock: true,
        featured: true,
        prescriptionRequired: false,
        packSize: "Pack of 10",
        benefits: ["Common pain relief medicine", "Easy-to-carry packaging", "Follow label instructions"],
    },
    {
        id: "P002",
        slug: "vitamin-c-tablets",
        name: "Vitamin C Tablets",
        category: "Vitamins & Supplements",
        price: 450,
        description: "Vitamin C supplement for everyday nutritional support.",
        longDescription:
            "Vitamin C is an essential nutrient. This product is intended as a supplement and should be used according to its packaging instructions.",
        imageLabel: "Vitamin C",
        icon: "vitamin",
        inStock: true,
        featured: true,
        prescriptionRequired: false,
        packSize: "30 Tablets",
        benefits: ["Vitamin C supplement", "Convenient tablet format", "Check dosage on packaging"],
    },
    {
        id: "P003",
        slug: "digital-thermometer",
        name: "Digital Thermometer",
        category: "Healthcare Essentials",
        price: 850,
        description: "A digital thermometer for checking body temperature.",
        longDescription:
            "A digital thermometer is a useful household healthcare device. Follow the manufacturer's instructions for correct use and cleaning.",
        imageLabel: "Temperature Care",
        icon: "thermometer",
        inStock: true,
        featured: true,
        prescriptionRequired: false,
        packSize: "1 Unit",
        benefits: ["Digital temperature display", "Reusable device", "Household healthcare essential"],
    },
    {
        id: "P004",
        slug: "hand-sanitizer",
        name: "Hand Sanitizer",
        category: "Personal Care",
        price: 250,
        description: "Hand hygiene essential for everyday use.",
        longDescription:
            "A convenient hand hygiene product. Use according to the instructions printed on the product packaging.",
        imageLabel: "Hand Hygiene",
        icon: "hygiene",
        inStock: true,
        featured: false,
        prescriptionRequired: false,
        packSize: "250 ml",
        benefits: ["Convenient hand hygiene", "Portable packaging", "Suitable for everyday routines"],
    },
    {
        id: "P005",
        slug: "first-aid-kit",
        name: "First Aid Kit",
        category: "First Aid",
        price: 1200,
        description: "A handy first aid kit for everyday preparedness.",
        longDescription:
            "A first aid kit can help keep basic first aid supplies organised at home or while travelling. Check the contents and expiry dates regularly.",
        imageLabel: "First Aid",
        icon: "firstaid",
        inStock: true,
        featured: true,
        prescriptionRequired: false,
        packSize: "1 Kit",
        benefits: ["Organised first aid supplies", "Useful for home and travel", "Check kit contents regularly"],
    },
    {
        id: "P006",
        slug: "multivitamin-tablets",
        name: "Multivitamin Tablets",
        category: "Vitamins & Supplements",
        price: 750,
        description: "Multivitamin supplement for nutritional support.",
        longDescription:
            "A multivitamin supplement containing a combination of vitamins and minerals. Check the ingredient list and product directions before use.",
        imageLabel: "Daily Nutrition",
        icon: "vitamin",
        inStock: true,
        featured: false,
        prescriptionRequired: false,
        packSize: "30 Tablets",
        benefits: ["Combination of nutrients", "Convenient tablet format", "Follow packaging directions"],
    },
    {
        id: "P007",
        slug: "medical-face-masks",
        name: "Medical Face Masks",
        category: "Healthcare Essentials",
        price: 300,
        description: "Disposable face masks for everyday hygiene routines.",
        longDescription:
            "Disposable face masks designed for general hygiene use. Follow the packaging instructions for proper use and disposal.",
        imageLabel: "Personal Protection",
        icon: "mask",
        inStock: true,
        featured: false,
        prescriptionRequired: false,
        packSize: "Pack of 10",
        benefits: ["Disposable design", "Convenient packaging", "Follow use and disposal instructions"],
    },
    {
        id: "P008",
        slug: "moisturising-skin-cream",
        name: "Moisturising Skin Cream",
        category: "Personal Care",
        price: 550,
        description: "A moisturising cream for everyday skincare.",
        longDescription:
            "A personal care moisturising cream. Review the ingredients before use, especially if you have sensitive skin.",
        imageLabel: "Skin Care",
        icon: "skincare",
        inStock: false,
        featured: false,
        prescriptionRequired: false,
        packSize: "100 g",
        benefits: ["Everyday skincare product", "Convenient pack size", "Check ingredients before use"],
    },
];

export const getProductBySlug = (slug: string) =>
    products.find((product) => product.slug === slug);

export const formatKES = (price: number) =>
    new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(price);
