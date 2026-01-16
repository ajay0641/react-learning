import { products } from '../data/products';
const ProductCard = ({ product }) => {
    return products.map((product) => (
        <div className="product-card" key={product.id} style={{backgroundColor: product.price > 1000 ? 'green' : 'blue', color: 'white'}}>
            <h4>{product.name}</h4>
            <p>{product.price}</p>
            <p>{product.category}</p>
            <p>{product.rating <= 4 ? 'Good Rating' : product.rating >= 4.5 ? 'Excellent Rating' : 'Average Rating'}</p>
            <p>{product.stock ? 'In Stock' : 'Out of Stock'}</p>
            <p>{product.discount ? `Discount: ${product.discount}%` : 'No Discount'}</p>
        </div>
    ))
}

export default ProductCard;