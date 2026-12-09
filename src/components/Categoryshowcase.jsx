import { useNavigate } from 'react-router-dom';

import {
  Headphones,
  Shirt,
  Armchair,
  Sparkles,
  Dumbbell,
  Gamepad2,
  LayoutGrid
} from 'lucide-react';

import './Categoryshowcase.css';

function CategoryShowcase() {
  const navigate = useNavigate();

  const categories = [
    { name: 'Electronics', icon: Headphones },
    { name: 'Fashion', icon: Shirt },
    { name: 'Home & Kitchen', icon: Armchair },
    { name: 'Beauty', icon: Sparkles },
    { name: 'Sports', icon: Dumbbell },
    { name: 'Toys & Games', icon: Gamepad2 },
    { name: 'More', icon: LayoutGrid }
  ];

  function handleCategoryClick(categoryName) {
    if (categoryName === 'More') {
      navigate('/shop');
    } else {
      navigate(`/shop?category=${encodeURIComponent(categoryName)}`);
    }
  }

  return (
    <section className="category-section" id="categories">
      <div className="category-container">

        {categories.map((category, index) => {
          const Icon = category.icon;

          return (
            <div
              className="category-item"
              key={index}
              onClick={() => handleCategoryClick(category.name)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCategoryClick(category.name);
                }
              }}
            >
              <div className="category-icon">
                <Icon size={28} />
              </div>

              <p>{category.name}</p>
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default CategoryShowcase;