import { createSlice } from '@reduxjs/toolkit';
import { ebookAccessService } from '../../services/ebookAccessService';

const initialState = {
  purchasedEbooks: ebookAccessService.getPurchasedEbooks(),
  stats: ebookAccessService.getAccessStats(),
};

const ebookAccessSlice = createSlice({
  name: 'ebookAccess',
  initialState,
  reducers: {
    // Carregar eBooks comprados do localStorage
    loadPurchasedEbooks: (state) => {
      state.purchasedEbooks = ebookAccessService.getPurchasedEbooks();
      state.stats = ebookAccessService.getAccessStats();
    },

    // Adicionar eBooks após compra bem-sucedida
    grantEbookAccess: (state, action) => {
      const { ebooks, paymentInfo } = action.payload;
      ebookAccessService.grantAccess(ebooks, paymentInfo);
      state.purchasedEbooks = ebookAccessService.getPurchasedEbooks();
      state.stats = ebookAccessService.getAccessStats();
    },

    // Revogar acesso a um eBook específico
    revokeEbookAccess: (state, action) => {
      const { ebookId } = action.payload;
      ebookAccessService.revokeAccess(ebookId);
      state.purchasedEbooks = ebookAccessService.getPurchasedEbooks();
      state.stats = ebookAccessService.getAccessStats();
    },

    // Limpar todos os acessos (debug/teste)
    clearAllEbookAccess: (state) => {
      ebookAccessService.clearAllAccess();
      state.purchasedEbooks = [];
      state.stats = {
        totalEbooksAccess: 0,
        totalSpent: 0,
        ebooks: [],
      };
    },
  },
});

export const {
  loadPurchasedEbooks,
  grantEbookAccess,
  revokeEbookAccess,
  clearAllEbookAccess,
} = ebookAccessSlice.actions;

export default ebookAccessSlice.reducer;
