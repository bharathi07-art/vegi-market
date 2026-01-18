import React from 'react';
import './product.css'
function ProductPage() {
    const vegetables = {
    "total": 20,
    "category": "Fresh Vegetables",
    "products": [
        {
            id: 1,
            name: "Carrot",
            scientificName: "Daucus carota",
            image: "https://images.unsplash.com/photo-1598170845058-78131a90f4bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Crunchy, sweet root vegetables packed with beta-carotene which converts to vitamin A in the body. Excellent for eye health and skin.",
            color: "Orange",
            season: "Year-round",
            storage: "Refrigerate in plastic bag for 2-3 weeks",
            nutrients: ["Vitamin A", "Vitamin K", "Fiber", "Potassium"],
            price: 2.99,
            unit: "per lb",
            organic: true,
            rating: 4.7
        },
        {
            id: 2,
            name: "Broccoli",
            scientificName: "Brassica oleracea",
            image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Nutrient-dense cruciferous vegetable with tree-like appearance. Rich in vitamins C and K, fiber, and potent antioxidants.",
            color: "Green",
            season: "Fall to Spring",
            storage: "Refrigerate in loose plastic bag for up to 5 days",
            nutrients: ["Vitamin C", "Vitamin K", "Folate", "Fiber"],
            price: 3.49,
            unit: "per head",
            organic: true,
            rating: 4.6
        },
        {
            id: 3,
            name: "Spinach",
            scientificName: "Spinacia oleracea",
            image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Leafy green vegetable with mild flavor, excellent for salads and cooking. Extremely high in iron, calcium, and vitamins A and K.",
            color: "Dark Green",
            season: "Spring and Fall",
            storage: "Refrigerate in airtight container for 3-5 days",
            nutrients: ["Iron", "Calcium", "Vitamin A", "Vitamin K"],
            price: 2.79,
            unit: "per bunch",
            organic: true,
            rating: 4.8
        },
        {
            id: 4,
            name: "Bell Pepper",
            scientificName: "Capsicum annuum",
            image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Sweet, crisp peppers available in various colors. Red peppers are ripened green peppers with higher vitamin C content.",
            color: "Red/Green/Yellow",
            season: "Summer",
            storage: "Refrigerate in crisper drawer for 1-2 weeks",
            nutrients: ["Vitamin C", "Vitamin A", "Vitamin B6", "Folate"],
            price: 1.99,
            unit: "each",
            organic: false,
            rating: 4.5
        },
        {
            id: 5,
            name: "Tomato",
            scientificName: "Solanum lycopersicum",
            image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Technically a fruit but used as vegetable. Rich in lycopene, an antioxidant linked to reduced risk of heart disease and cancer.",
            color: "Red",
            season: "Summer",
            storage: "Store at room temperature until ripe, then refrigerate",
            nutrients: ["Vitamin C", "Potassium", "Lycopene", "Vitamin K"],
            price: 2.49,
            unit: "per lb",
            organic: true,
            rating: 4.7
        },
        {
            id: 6,
            name: "Cucumber",
            scientificName: "Cucumis sativus",
            image: "https://images.unsplash.com/photo-1584282486555-42a9473c7e4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Refreshing, hydrating vegetable with high water content. Great for salads, pickling, or as a healthy snack.",
            color: "Green",
            season: "Summer",
            storage: "Refrigerate for up to 1 week",
            nutrients: ["Vitamin K", "Potassium", "Magnesium", "Hydration"],
            price: 1.29,
            unit: "each",
            organic: false,
            rating: 4.3
        },
        {
            id: 7,
            name: "Onion",
            scientificName: "Allium cepa",
            image: "https://images.unsplash.com/photo-1559611257-6d0ad57a53a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Pungent bulb vegetable used as base flavor in countless dishes. Contains antioxidants and compounds with anti-inflammatory properties.",
            color: "White/Yellow/Red",
            season: "Year-round",
            storage: "Cool, dry, dark place for several weeks",
            nutrients: ["Vitamin C", "Vitamin B6", "Manganese", "Antioxidants"],
            price: 1.49,
            unit: "per lb",
            organic: false,
            rating: 4.4
        },
        {
            id: 8,
            name: "Potato",
            scientificName: "Solanum tuberosum",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Versatile starchy tuber available in many varieties. Excellent source of carbohydrates, vitamin C, and potassium.",
            color: "Brown/Red/Yellow",
            season: "Year-round",
            storage: "Cool, dark, dry place (not refrigerated)",
            nutrients: ["Potassium", "Vitamin C", "Vitamin B6", "Fiber"],
            price: 0.99,
            unit: "per lb",
            organic: true,
            rating: 4.6
        },
        {
            id: 9,
            name: "Cauliflower",
            scientificName: "Brassica oleracea",
            image: "https://images.unsplash.com/photo-1613743983303-b3e89f8a2b80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Versatile cruciferous vegetable that can be roasted, mashed, or used as low-carb substitute for rice or pizza crust.",
            color: "White",
            season: "Fall to Spring",
            storage: "Refrigerate in plastic bag for 5-7 days",
            nutrients: ["Vitamin C", "Vitamin K", "Folate", "Fiber"],
            price: 3.99,
            unit: "per head",
            organic: true,
            rating: 4.7
        },
        {
            id: 10,
            name: "Eggplant",
            scientificName: "Solanum melongena",
            image: "https://images.unsplash.com/photo-1595084280244-89bdad285d8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Spongy, absorbent vegetable perfect for grilling, baking, or making dishes like baba ghanoush. Rich in antioxidants.",
            color: "Purple",
            season: "Summer to Fall",
            storage: "Refrigerate for 5-7 days",
            nutrients: ["Fiber", "Manganese", "Folate", "Potassium"],
            price: 2.29,
            unit: "each",
            organic: false,
            rating: 4.2
        },
        {
            id: 11,
            name: "Zucchini",
            scientificName: "Cucurbita pepo",
            image: "https://images.unsplash.com/photo-1540420828642-fca2c5c18abb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Mild-flavored summer squash with soft skin that doesn't need peeling. Low in calories and very versatile in cooking.",
            color: "Green",
            season: "Summer",
            storage: "Refrigerate in plastic bag for 4-5 days",
            nutrients: ["Vitamin C", "Vitamin B6", "Manganese", "Fiber"],
            price: 1.89,
            unit: "per lb",
            organic: true,
            rating: 4.5
        },
        {
            id: 12,
            name: "Lettuce",
            scientificName: "Lactuca sativa",
            image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Crisp leafy green, base for most salads. Different varieties include romaine, iceberg, and butterhead.",
            color: "Green",
            season: "Spring and Fall",
            storage: "Refrigerate in airtight container for 5-7 days",
            nutrients: ["Vitamin K", "Vitamin A", "Folate", "Iron"],
            price: 1.99,
            unit: "per head",
            organic: true,
            rating: 4.4
        },
        {
            id: 13,
            name: "Sweet Potato",
            scientificName: "Ipomoea batatas",
            image: "https://images.unsplash.com/photo-1564584217131-8d41f8cc145b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Sweet, starchy root vegetable with orange flesh. Rich in beta-carotene, fiber, and vitamins. Healthier alternative to regular potatoes.",
            color: "Orange",
            season: "Fall",
            storage: "Cool, dark place (not refrigerated)",
            nutrients: ["Vitamin A", "Vitamin C", "Manganese", "Fiber"],
            price: 1.79,
            unit: "per lb",
            organic: true,
            rating: 4.8
        },
        {
            id: 14,
            name: "Asparagus",
            scientificName: "Asparagus officinalis",
            image: "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Tender spring vegetable with distinctive spear-like appearance. Natural diuretic and excellent source of folate.",
            color: "Green",
            season: "Spring",
            storage: "Refrigerate upright in water for 3-4 days",
            nutrients: ["Folate", "Vitamin K", "Vitamin C", "Fiber"],
            price: 4.99,
            unit: "per bunch",
            organic: true,
            rating: 4.6
        },
        {
            id: 15,
            name: "Mushroom",
            scientificName: "Agaricus bisporus",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            description: "Edible fungi with meaty texture. Low in calories but high in B vitamins, selenium, and antioxidants. Great meat substitute.",
            color: "White/Brown",
            season: "Year-round",
            storage: "Refrigerate in paper bag for 5-7 days",
            nutrients: ["B Vitamins", "Selenium", "Copper", "Antioxidants"],
            price: 3.29,
            unit: "per 8oz package",
            organic: true,
            rating: 4.5
        }
    ]
    };
    return (
      <div className="vegetable-list">
        <h2>Fresh Vegetables</h2>

        {/* Using map() method to loop through vegetables */}
        <div className="vegetables-container">
          { vegetables.products.map((vegetable) => (
            <div key={vegetable.id} className="veg-box">
              <img className='imgs' src={vegetable.image} alt={vegetable.name} />
              <div className='dis'>
                <h3>{vegetable.name}</h3>
                <p className='discription'>{vegetable.description}</p>
              </div>
              <div className="veg-footer">
                <span className="price">${vegetable.price}</span>
                <span className="rating">⭐ {vegetable.rating}</span>
              </div>
              <div className='btns'>
                <button className='buy'>Buy</button>
                <button className='atc'>Add to cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
}
export default ProductPage;
