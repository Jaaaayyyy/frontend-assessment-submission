import { render, screen, fireEvent, within } from "@testing-library/react";
import CartPage from "../pages/CartPage/CartPage";
import { CartContext } from "../hooks/CartContext";
import cartReducer from "../hooks/cartReducer";
import { expect, test, describe } from "vitest";
import { useReducer } from "react";

function TestCartProvider({ initialCart, children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  const totalCost = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, dispatch, totalCost, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

// allow tests to start from any cart stage for simplicity purposes
function renderCartPage(initialCart) {
  return render(
    <TestCartProvider initialCart={initialCart}>
      <CartPage />
    </TestCartProvider>,
  );
}
describe("CartPage test cases", () => {
  test("renders empty state correctly", () => {
    renderCartPage([]);

    expect(screen.getByTestId("cart-item-count").textContent).toBe("0");
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $0.00",
    );

    expect(screen.getByTestId("cart-empty")).toBeInTheDocument();

    // no cards when empty
    expect(screen.queryAllByTestId("cart-card").length).toBe(0);
  });

  test("renders multiple items", () => {
    renderCartPage([
      { id: 1, title: "Item A", qty: 2, price: 10, image: "a.png" },
      { id: 2, title: "Item B", qty: 1, price: 5.5, image: "b.png" },
    ]);
    // empty message not shown
    expect(screen.queryByTestId("cart-empty")).toBeNull();
    // cards exist
    expect(screen.getByTestId("cart-list")).toBeInTheDocument();
    expect(screen.getByTestId("cart-item-qty-1")).toBeInTheDocument();
    expect(screen.getByTestId("cart-item-qty-2")).toBeInTheDocument();

    // cards count
    const list = screen.getByTestId("cart-list");
    expect(within(list).getAllByTestId("cart-card").length).toBe(2);

    // header item count = sum qty
    expect(screen.getByTestId("cart-item-count").textContent).toBe("3");

    // qty
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-qty-2").textContent).toBe("1");

    // total cost of each item
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$20.00",
    );
    expect(screen.getByTestId("cart-item-line-total-2").textContent).toBe(
      "$5.50",
    );
    // subtotal
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $25.50",
    );
  });

  test("increment basic", () => {
    renderCartPage([
      { id: 1, title: "Item A", qty: 2, price: 10, image: "a.png" },
    ]);

    // cards exist
    expect(screen.getByTestId("cart-list")).toBeInTheDocument();
    const list = screen.getByTestId("cart-list");
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);

    expect(screen.getByTestId("cart-item-count").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$20.00",
    );
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $20.00",
    );

    fireEvent.click(screen.getByTestId("cart-item-increment-1"));

    // post increment
    expect(screen.getByTestId("cart-list")).toBeInTheDocument();
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);
    expect(screen.getByTestId("cart-item-count").textContent).toBe("3");
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("3");
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$30.00",
    );
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $30.00",
    );

    // 1 card exists - Theres no 2
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);
  });

  test("decrement basic case (Non-zero)", () => {
    renderCartPage([
      { id: 1, title: "Item A", qty: 3, price: 10, image: "a.png" },
    ]);

    // cards exist
    expect(screen.getByTestId("cart-list")).toBeInTheDocument();
    const list = screen.getByTestId("cart-list");
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);

    expect(screen.getByTestId("cart-item-count").textContent).toBe("3");
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("3");
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$30.00",
    );
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $30.00",
    );

    fireEvent.click(screen.getByTestId("cart-item-decrement-1"));

    // post decrement
    expect(screen.getByTestId("cart-card")).toBeInTheDocument();
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);
    expect(screen.getByTestId("cart-item-count").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$20.00",
    );
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $20.00",
    );

    // 1 card exists - Theres no 2
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);
  });

  test("decrement edge case - remove item when qty = 0", () => {
    renderCartPage([
      { id: 1, title: "Item A", qty: 1, price: 10, image: "a.png" },
    ]);

    // cards exist
    expect(screen.getByTestId("cart-list")).toBeInTheDocument();
    expect(
      within(screen.getByTestId("cart-list")).getAllByTestId("cart-card")
        .length,
    ).toBe(1);

    expect(screen.getByTestId("cart-item-count").textContent).toBe("1");
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("1");
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$10.00",
    );
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $10.00",
    );

    fireEvent.click(screen.getByTestId("cart-item-decrement-1"));

    // post decrement when qty = 0
    expect(screen.queryAllByTestId("cart-card").length).toBe(0);
    expect(screen.getByTestId("cart-item-count").textContent).toBe("0");
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $0.00",
    );
    expect(screen.getByTestId("cart-empty")).toBeInTheDocument();
  });

  test("remove button removes only that item", () => {
    renderCartPage([
      { id: 1, title: "Item A", qty: 2, price: 10, image: "a.png" },
      { id: 2, title: "Item B", qty: 1, price: 5.5, image: "b.png" },
    ]);

    // cards exist
    expect(screen.getByTestId("cart-list")).toBeInTheDocument();
    const list = screen.getByTestId("cart-list");
    expect(within(list).getAllByTestId("cart-card").length).toBe(2);

    expect(screen.getByTestId("cart-item-count").textContent).toBe("3");
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $25.50",
    );

    fireEvent.click(screen.getByTestId("cart-item-remove-1"));

    // after removing item 1
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);

    // item 2 still here
    expect(screen.getByTestId("cart-item-count").textContent).toBe("1");
    expect(screen.getByTestId("cart-item-qty-2").textContent).toBe("1");
    expect(screen.getByTestId("cart-item-line-total-2").textContent).toBe(
      "$5.50",
    );

    // Subtotal
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $5.50",
    );

    // cards count is 1
    expect(within(list).getAllByTestId("cart-card").length).toBe(1);
  });

  test("increment item 2 only. Subtotal will change", () => {
    renderCartPage([
      { id: 1, title: "Item A", qty: 2, price: 10, image: "a.png" },
      { id: 2, title: "Item B", qty: 1, price: 5.5, image: "b.png" },
    ]);

    // cards exist
    expect(screen.getByTestId("cart-list")).toBeInTheDocument();
    const list = screen.getByTestId("cart-list");
    expect(within(list).getAllByTestId("cart-card").length).toBe(2);

    expect(screen.getByTestId("cart-item-count").textContent).toBe("3");
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$20.00",
    );
    expect(screen.getByTestId("cart-item-qty-2").textContent).toBe("1");
    expect(screen.getByTestId("cart-item-line-total-2").textContent).toBe(
      "$5.50",
    );
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $25.50",
    );

    fireEvent.click(screen.getByTestId("cart-item-increment-2"));

    // cards still exist
    expect(within(list).getAllByTestId("cart-card").length).toBe(2);

    // item 1 unchanged
    expect(screen.getByTestId("cart-item-qty-1").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-line-total-1").textContent).toBe(
      "$20.00",
    );

    // item 2 updated
    expect(screen.getByTestId("cart-item-qty-2").textContent).toBe("2");
    expect(screen.getByTestId("cart-item-line-total-2").textContent).toBe(
      "$11.00",
    );

    // totals updated
    expect(screen.getByTestId("cart-item-count").textContent).toBe("4");
    expect(screen.getByTestId("cart-subtotal").textContent).toBe(
      "Subtotal: $31.00",
    );

    expect(within(list).getAllByTestId("cart-card").length).toBe(2);
  });
});
