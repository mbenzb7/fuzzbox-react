export default function Cart({ cart, onRemove }) {
  if (cart.length === 0) {
    return (
      <section className="cart">
        <h2>ตะกร้าสินค้า</h2>
        <p className="empty-message">ยังไม่มีสินค้าในตะกร้า</p>
      </section>
    );
  }

  let total = 0;

  cart.forEach((item) => {
    total = total + item.price;
  });

  return (
    <section className="cart">
      <h2>ตะกร้าสินค้า</h2>
      <ul className="cart-list">
        {cart.map((item) => (
          <li className="cart-item" key={item.cartId}>
            <span>{item.name}</span>
            <span>
              ฿{item.price}
              <button className="btn btn-remove" onClick={() => onRemove(item.cartId)}>
                ลบ
              </button>
            </span>
          </li>
        ))}
      </ul>
      <p className="cart-total">รวม ฿{total}</p>
    </section>
  );
}