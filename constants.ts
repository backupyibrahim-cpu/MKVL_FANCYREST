
import { Product, Bundle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight Cocoa Rush',
    flavor: 'Double Dark Chocolate',
    price: 3.49,
    protein: 22,
    calories: 190,
    description: 'A decadent blend of premium organic cocoa and sea salt. Zero chalky aftertaste.',
    image: 'https://images.unsplash.com/photo-1622484211148-71649999079a?auto=format&fit=crop&q=80&w=400',
    benefits: ['Antioxidant Rich', '2g Sugar', 'Gluten Free'],
    isPopular: true
  },
  {
    id: '2',
    name: 'Salted Peak Peanut',
    flavor: 'Salted Peanut Butter',
    price: 3.49,
    protein: 20,
    calories: 210,
    description: 'Creamy peanut butter core with a crunch that satisfies every craving.',
    image: 'https://images.unsplash.com/photo-1622484210629-94f4a382c422?auto=format&fit=crop&q=80&w=400',
    benefits: ['Healthy Fats', 'Fiber Rich', 'Dairy Free']
  },
  {
    id: '3',
    name: 'Arctic Berry Blast',
    flavor: 'Blueberry Cheesecake',
    price: 3.49,
    protein: 18,
    calories: 180,
    description: 'Real freeze-dried berries mixed with a smooth creamy texture.',
    image: 'https://images.unsplash.com/photo-1590080876116-2580790176df?auto=format&fit=crop&q=80&w=400',
    benefits: ['Low Carb', 'No Artificial Colors', 'Soy Free']
  },
  {
    id: '4',
    name: 'Golden Morning Glow',
    flavor: 'Honey Almond Crunch',
    price: 3.49,
    protein: 20,
    calories: 200,
    description: 'The perfect breakfast companion. Lightly sweet with a satisfying toasted almond finish.',
    image: 'https://images.unsplash.com/photo-1590080875238-89c0a6b72a0f?auto=format&fit=crop&q=80&w=400',
    benefits: ['Natural Energy', 'Rich in Vitamin E', 'Keto Friendly']
  }
];

export const BUNDLES: Bundle[] = [
  {
    id: 'b1',
    name: 'The Trial Box',
    description: '3 of each flavor. Perfect for discovering your favorite FuelFlow.',
    price: 35.99,
    savings: 'Save 15%',
    itemCount: 12,
    image: 'https://images.unsplash.com/photo-1584305671593-41a457c84a9c?auto=format&fit=crop&q=80&w=600',
    tag: 'Best Value'
  },
  {
    id: 'b2',
    name: 'The Athlete Pack',
    description: '24 bars total. Choose your two favorite flavors.',
    price: 64.99,
    savings: 'Save 25%',
    itemCount: 24,
    image: 'https://images.unsplash.com/photo-1607349913338-fca6f7fc42d0?auto=format&fit=crop&q=80&w=600',
    tag: 'Popular'
  },
  {
    id: 'b3',
    name: 'Elite Performance Case',
    description: '48 bars. Bulk supply for intense training cycles.',
    price: 119.99,
    savings: 'Save 30%',
    itemCount: 48,
    image: 'https://images.unsplash.com/photo-1550583760-70014302213b?auto=format&fit=crop&q=80&w=600'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Marcus J.",
    role: "Marathon Runner",
    text: "The first protein bar that actually tastes like real food. I don't feel bloated after my runs.",
    rating: 5
  },
  {
    id: 2,
    name: "Sarah L.",
    role: "CrossFit Coach",
    text: "FuelFlow is a staple in my gym bag. The macro profile is unbeatable for the price.",
    rating: 5
  },
  {
    id: 3,
    name: "David K.",
    role: "Software Engineer",
    text: "Perfect for a quick office snack. Midnight Cocoa is dangerously delicious.",
    rating: 5
  }
];
