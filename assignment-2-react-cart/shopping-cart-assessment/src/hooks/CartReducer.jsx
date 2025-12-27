// payload: {id,title,price,image}
export default function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const item = action.payload;
      const cartItem = state.find((x) => x.id === item.id);

      if (cartItem) {
        return state.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x,
        );
      }
      return [...state, { ...item, qty: 1 }];
    }

    case "REMOVE": {
      const id = action.payload;
      return state.filter((x) => x.id !== id);
    }

    case "INCREMENT": {
      const id = action.payload;
      return state.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x));
    }
    // Account for case whereby qty = 0
    case "DECREMENT": {
      const id = action.payload;

      return state
        .map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x))
        .filter((x) => x.qty > 0);
    }
    default:
      state;
  }
}
