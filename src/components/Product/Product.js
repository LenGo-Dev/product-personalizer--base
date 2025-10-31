import styles from './Product.module.scss';
import {useMemo, useState} from 'react';
import PropTypes from 'prop-types';
import ProductImage from "../ProductImage/ProductImage";
import ProductForm from '../ProductForm/ProductForm';

const Product = ({ id, name, title, colors, sizes, basePrice}) => {
  const [currentColor, setCurrentColor] = useState(colors[0]);
  const [currentSize, setCurrentSize] = useState(sizes[0].name);

  const price = useMemo(() => {
    const selectedSize = sizes.find(size => size.name === currentSize);
    const additional = selectedSize ? selectedSize.additionalPrice : 0;
    return basePrice + additional;
  }, [basePrice, sizes, currentSize]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Add to Cart', {
      product: title,
      color: currentColor,
      size: currentSize,
      finalPrice: price,
    });
  };

  return (
    <article className={styles.product}>
      <ProductImage
        name={name}
        title={title}
        currentColor={currentColor}
      />
      <div>
        <header>
          <h2 className={styles.name}>{title}</h2>
          <span className={styles.price}>Price: {price}$</span>
        </header>
        <ProductForm
          title={title}
          colors={colors}
          sizes={sizes}
          currentSize={currentSize}
          setCurrentSize={setCurrentSize}
          currentColor={currentColor}
          setCurrentColor={setCurrentColor}
          onSubmit={handleSubmit}
        />
      </div>
    </article>
  )
};

Product.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  name: PropTypes.string,
  title: PropTypes.string.isRequired,
  colors: PropTypes.arrayOf(PropTypes.string),
  sizes: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      additionalPrice: PropTypes.number.isRequired,
    })
  ),
  basePrice: PropTypes.number.isRequired,
};

export default Product;