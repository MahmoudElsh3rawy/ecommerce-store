const CartItem = ({ item }) => {
  const { id, name, imageSrc, price, quantity, imageAlt } = item;
  return (
    <div>
      <div>
        <div>
          <img src={imageSrc} alt={imageAlt} />
        </div>
      </div>
    </div>
  );
};

export default CartItem;
