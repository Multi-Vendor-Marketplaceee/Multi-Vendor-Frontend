// ShopEase demo product catalogue
// Each product has colour-specific images and selectable variants.

export const products = [
  // 1. WIRELESS HEADPHONES
  {
    id: 101,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    oldPrice: 2499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=900&auto=format&fit=crop",
    description: "Comfortable wireless headphones for music, calls and everyday entertainment.",
    stock: 25,
    variants: {
      colors: ["Black", "Blue", "Mixed"],
      sizes: [],
      colorImages: {
        Black: [
          "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=900&auto=format&fit=crop"
        ],
        Blue: [
          "https://images.unsplash.com/photo-1612858250434-b5358e2b3625?w=900&auto=format&fit=crop"
        ],
        Mixed: [
          "https://images.unsplash.com/photo-1556379070-07b25e2d7b3d?w=900&auto=format&fit=crop"
        ]
      }
    }
  },

  // 2. EVERYDAY SNEAKERS
  {
    id: 102,
    name: "Everyday Sneakers",
    category: "Footwear",
    price: 1799,
    oldPrice: 2499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1532561685579-890e8f61456a?w=900&auto=format&fit=crop",
    description: "Versatile everyday sneakers with a comfortable fit and sporty style.",
    stock: 22,
    variants: {
      colors: ["Grey", "Black & White"],
      sizes: ["6", "7", "8", "9", "10"],
      colorImages: {
        Grey: [
          "https://images.unsplash.com/photo-1532561685579-890e8f61456a?w=900&auto=format&fit=crop"
        ],
        "Black & White": [
          "https://images.unsplash.com/photo-1520316587275-5e4f06f355e6?w=900&auto=format&fit=crop"
        ]
      }
    }
  },

  // 3. LEATHER HANDBAG
  {
    id: 103,
    name: "Leather Handbag",
    category: "Fashion",
    price: 1899,
    oldPrice: 2799,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1706794440955-7f2cbca00bfc?w=900&auto=format&fit=crop",
    description: "A stylish handbag with a spacious interior for everyday essentials.",
    stock: 15,
    variants: {
      colors: ["Assorted", "Brown"],
      sizes: [],
      colorImages: {
        Assorted: [
          "https://images.unsplash.com/photo-1706794440955-7f2cbca00bfc?w=900&auto=format&fit=crop"
        ],
        Brown: [
          "https://images.unsplash.com/photo-1774702535771-eec0c74d6cb9?w=900&auto=format&fit=crop"
        ]
      }
    }
  },

  // 4. CLASSIC WRIST WATCH
  {
    id: 104,
    name: "Classic Wrist Watch",
    category: "Accessories",
    price: 1999,
    oldPrice: 2999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1619225379807-e9002c44c462?w=900&auto=format&fit=crop",
    description: "A timeless wristwatch with a clean design for everyday and formal wear.",
    stock: 15,
    variants: {
      colors: ["Blue & Silver", "Black & Silver"],
      sizes: [],
      colorImages: {
        "Blue & Silver": [
          "https://images.unsplash.com/photo-1619225379807-e9002c44c462?w=900&auto=format&fit=crop"
        ],
        "Black & Silver": [
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&auto=format&fit=crop"
        ]
      }
    }
  },

  // 5. WIRELESS HEADSET
  {
    id: 105,
    name: "Wireless Headset",
    category: "Electronics",
    price: 1699,
    oldPrice: 2299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop",
    description: "A lightweight wireless headset designed for daily listening.",
    stock: 18,
    variants: {
      colors: ["Black", "Black & Blue"],
      sizes: [],
      colorImages: {
        Black: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop"
        ],
        "Black & Blue": [
          "https://images.unsplash.com/photo-1612858250434-b5358e2b3625?w=900&auto=format&fit=crop"
        ]
      }
    }
  },

  // 6. FASHION SUNGLASSES
  {
    id: 106,
    name: "Fashion Sunglasses",
    category: "Accessories",
    price: 899,
    oldPrice: 1399,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&auto=format&fit=crop",
    description: "Classic sunglasses that add a fashionable touch to everyday outfits.",
    stock: 27,
    variants: {
      colors: ["Black", "White"],
      sizes: [],
      colorImages: {
        Black: [
          "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&auto=format&fit=crop"
        ],
        White: [
          "https://images.unsplash.com/photo-1563903530908-afdd155d057a?w=900&auto=format&fit=crop"
        ]
      }
    }
  },

  // 7. MODERN TABLE LAMP
  {
    id: 107,
    name: "Modern Table Lamp",
    category: "Home & Kitchen",
    price: 1199,
    oldPrice: 1799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&auto=format&fit=crop",
    description: "A modern decorative table lamp that adds warmth to your living space.",
    stock: 14,
    variants: {
      colors: ["White"],
      sizes: [],
      colorImages: {
        White: [
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&auto=format&fit=crop"
        ]
      }
    }
  },

  // 8. LEATHER CROSSBODY BAG
  {
    id: 108,
    name: "Leather Crossbody Bag",
    category: "Fashion",
    price: 1599,
    oldPrice: 2199,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1575671153502-a417e2ddd259?w=900&auto=format&fit=crop",
    description: "A compact crossbody bag for carrying your everyday essentials.",
    stock: 20,
    variants: {
      colors: ["Brown", "Assorted"],
      sizes: [],
      colorImages: {
        Brown: [
          "https://images.unsplash.com/photo-1575671153502-a417e2ddd259?w=900&auto=format&fit=crop"
        ],
        Assorted: [
          "https://images.unsplash.com/photo-1706794440955-7f2cbca00bfc?w=900&auto=format&fit=crop"
        ]
      }
    }
  }
];