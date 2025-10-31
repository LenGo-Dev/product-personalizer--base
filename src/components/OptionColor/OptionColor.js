import styles from "../Product/Product.module.scss";
import clsx from "clsx";
import PropTypes from 'prop-types';

const OptionColor = ({colors, currentColor, setCurrentColor}) => {
  const prepareColorClassName = (color) => {
    return styles['color' + color[0].toUpperCase() + color.substr(1).toLowerCase()];
  };
  return (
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
  )
}

OptionColor.propTypes = {
  colors: PropTypes.arrayOf(PropTypes.string).isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
};

export default OptionColor;