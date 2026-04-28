/**
 * Carrinho persistido no localStorage
 */
export const cartMiddleware =
  (store) =>
  (next) =>
  (action) => {
    // Executar a ação
    const result = next(action);

    // Se a ação for relacionada ao carrinho, salvar no localStorage
    if (action.type.startsWith('cart/')) {
      const state = store.getState();
      const cartState = state.cart;

      localStorage.setItem('ebookCart', JSON.stringify(cartState));
    }

    return result;
  };

/**
 * Carregar carrinho do localStorage na inicialização
 */
export const loadCartFromStorage = () => {
  try {
    const stored = localStorage.getItem('ebookCart');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Erro ao carregar carrinho do localStorage:', error);
  }
  return null;
};

export default cartMiddleware;
