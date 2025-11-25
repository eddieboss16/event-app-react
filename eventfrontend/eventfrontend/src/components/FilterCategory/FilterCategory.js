import React from 'react';
import './FilterCategory.css';

const FilterCategory = ({ onFilterChange }) => {
    const categories = [
        'All', 'music', 'concert', 'comedy', 'education', 'technology', 'sports', 
        'art', 'health', 'business', 'fashion', 'kids entertainment', 'festivals'
    ];

    const handleCategoryChange = (category) => {
        console.log('Category selected:', category); // Debugging line
        onFilterChange(category);
    };
    

    return (
        <div className="filter-category-container">
            {categories.map(category => (
                <button
                    key={category}
                    className="filter-button"
                    onClick={() => handleCategoryChange(category)}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default FilterCategory;
