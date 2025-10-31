import styles from './Product.module.scss';
import clsx from 'clsx';
import { useState} from 'react';
import PropTypes from 'prop-types';
import Button from '../Button/Button';

const Product = ({ id, name, title, colors, sizes, basePrice}) => {
  const [currentColor, setCurrentColor] = useState(colors[0]);
  const [currentSize, setCurrentSize] = useState(sizes[0].name);

  const prepareColorClassName = (color) => {
    return styles['color' + color[0].toUpperCase() + color.substr(1).toLowerCase()];
  };

  const getPrice = () => {
    const selectedSize = sizes.find(size => size.name === currentSize);
    const additional = selectedSize ? selectedSize.additionalPrice : 0;
    return basePrice + additional;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Add to Cart', {
      product: title,
      color: currentColor,
      size: currentSize,
      finalPrice: getPrice(),
    });
  };

  const imageSrc = `${process.env.PUBLIC_URL}/images/products/shirt-${name}--${currentColor}.jpg`;
  const imageAlt = `${title} - ${currentColor}`;

  return (
    <article className={styles.product}>
      <div className={styles.imageContainer}>
        <img 
          className={styles.image}
          alt={imageAlt}
          src={imageSrc} />
      </div>
      <div>
        <header>
          <h2 className={styles.name}>{title}</h2>
          <span className={styles.price}>Price: {getPrice()}$</span>
        </header>
        <form onSubmit={handleSubmit}>
          <div className={styles.sizes}>
            <h3 className={styles.optionLabel}>Sizes</h3>
            <ul className={styles.choices}>
              {sizes.map((sizeObj) => (
                <li key={sizeObj.name}>
                  <button
                    type="button"
                    onClick={() => setCurrentSize(sizeObj.name)}
                    className={clsx(
                      styles.sizeButton,
                      sizeObj.name === currentSize && styles.active
                    )}
                  >
                    {sizeObj.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.colors}>
            <h3 className={styles.optionLabel}>Colors</h3>
            <ul className={styles.choices}>
              {colors.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setCurrentColor(item)}
                    className={clsx(
                      prepareColorClassName(item),
                      item === currentColor && styles.active
                    )}
                  >
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <Button className={styles.button} type="submit">
            <span className="fa fa-shopping-cart"/>
          </Button>
        </form>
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