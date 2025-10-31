import styles from "../Product/Product.module.scss";
import Button from "../Button/Button";
import OptionSize from "../OptionSize/OptionSize";
import OptionColor from "../OptionColor/OptionColor";
import PropTypes from 'prop-types';

const ProductForm = ({colors, sizes, currentColor, setCurrentColor, currentSize, setCurrentSize, onSubmit}) => {
  return (
    <form onSubmit={onSubmit}>
      <OptionSize
        sizes={sizes}
        currentSize={currentSize}
        setCurrentSize={setCurrentSize}
      />
      <OptionColor
        colors={colors}
        currentColor={currentColor}
        setCurrentColor={setCurrentColor}
      />
      <Button className={styles.button} type="submit">
        <span className="fa fa-shopping-cart"/>
      </Button>
    </form>
  )
}

ProductForm.propTypes = {
  title: PropTypes.string.isRequired,
  colors: PropTypes.arrayOf(PropTypes.string),
  sizes: PropTypes.array,
  currentColor: PropTypes.string,
  setCurrentColor: PropTypes.func.isRequired,
  currentSize: PropTypes.string,
  setCurrentSize: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default ProductForm;