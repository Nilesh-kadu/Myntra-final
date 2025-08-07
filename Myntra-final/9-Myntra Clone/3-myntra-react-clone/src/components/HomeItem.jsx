const HomeItem = ({ item }) => {
  const handleAddToBag = () => {
    addToBag(item.id); // Ensure addToBag is defined in scope or passed via props
  };

  return (
    <div className="item-container">
      <img className="item-image" src={item.image} alt="item" />
      <div className="rating">
        {item.rating.stars}⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
        <span className="current-price">₹{item.current_price}</span>
        <span className="original-price">₹{item.original_price}</span>
        <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      <button
        className="btn-add-bag"
        onClick={() => console.log("item was clicked")}
      >
        Add To Bag
      </button>
    </div>
  );
};

export default HomeItem;
