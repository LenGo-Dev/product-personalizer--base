import styles from "../Product/Product.module.scss";
import clsx from "clsx";
import PropTypes from 'prop-types';

const OptionSize = ({sizes, currentSize, setCurrentSize}) => {
  return (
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
  )
}

OptionSize.propTypes = {
  sizes: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      additionalPrice: PropTypes.number.isRequired,
    })
  ).isRequired,
  currentSize: PropTypes.string.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
};

export default OptionSize;