export const BRAND = {
  name: 'Zero Gineco',
  company: 'Zero Gineco',
  tagline: 'Suporte natural para homens que querem cuidar do peitoral, da confiança e do equilíbrio hormonal',
  logo: 'https://i.ibb.co/xqLxyr9V/image.png',
  productImage: 'https://i.ibb.co/7d5krxqZ/image.png',
  howItWorksImage: 'https://i.ibb.co/twgkVzP9/image.png',
} as const;

export interface Offer {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  installments: string;
  image: string;
  popular: boolean;
  capsules: string;
}

export const OFFERS: Offer[] = [
  {
    id: 1,
    name: 'KIT EXPERIMENTO',
    price: '39,00',
    originalPrice: '197,00',
    installments: '12x de R$ 3,25',
    image: 'https://i.ibb.co/XrGs8yf0/image.png',
    popular: false,
    capsules: '1 pote • 240 cápsulas',
  },
  {
    id: 2,
    name: 'TRATAMENTO FORTE',
    price: '59,00',
    originalPrice: '394,00',
    installments: '12x de R$ 4,92',
    image: 'https://i.ibb.co/twgbG39H/image.png',
    popular: true,
    capsules: '2 potes • 480 cápsulas',
  },
  {
    id: 3,
    name: 'MELHOR CUSTO-BENEFÍCIO',
    price: '79,00',
    originalPrice: '591,00',
    installments: '12x de R$ 6,58',
    image: 'https://i.ibb.co/DfNgP3Xk/image.png',
    popular: false,
    capsules: '3 potes • 720 cápsulas',
  },
];
