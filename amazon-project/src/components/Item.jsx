import { useCartContext } from "../features/cart/cartContext";

const Item = ({ product }) => {
  const { addToCart } = useCartContext();

  if (!product) return null;

  const { image, title, rating, price } = product;

  return (
    <article className="product-card">
      <img className="product-card__img" src={image} alt={title} />
      <div className="product-card__body">
        <h4 className="product-card__title">{title}</h4>
        <p className="product-card__rating">{rating} ★</p>
        <p className="product-card__price">R {price.toFixed(2)}</p>
        <button type="button" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default Item;
