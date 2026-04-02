import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { logoutAsync } from './authSlice';

// 🔹 HOME PRINCIPAL
export const fetchHomeData = createAsyncThunk(
  'home/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      return await api.get('/webhook/app/home');
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Erro ao carregar home'
      );
    }
  }
);

// 🔹 BANNERS
export const fetchHomeBanners = createAsyncThunk(
  'home/fetchBanners',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/webhook/app/home/banners');

      // 👇 aqui está o array correto
      return response.data || [];
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Erro ao carregar banners'
      );
    }
  }
);

export const fetchVisitasParceiro = createAsyncThunk(
  'home/fetchVisitasParceiro',
  async ({ codparc }, { rejectWithValue, dispatch }) => {
    try {
      const response = await api.post('/webhook/crm/searchparceiro', {
        consultor_id: '0000000',
        codparc: codparc,
      });

      const data = response.data;

      return data ? [data] : [];

    } catch (err) {
      const errorMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message;

      // 🔥 TRATAMENTO DO JWT EXPIRADO
      if (errorMessage === 'jwt expired') {
        dispatch(logoutAsync());
      }

      return rejectWithValue(
        errorMessage || 'Erro ao carregar a visita do parceiro'
      );
    }
  }
);

// 🔹 DESTAQUES
export const fetchHomeHighlights = createAsyncThunk(
  'home/fetchHighlights',
  async (_, { rejectWithValue }) => {
    try {
      return await api.get('/webhook/app/home/highlights');
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Erro ao carregar destaques'
      );
    }
  }
);

const homeSlice = createSlice({
  name: 'home',
  initialState: {
    // 🔹 dados
    data: null,
    banners: [],
    highlights: [],
    visitasParceiro: [], // 👈 NOVO

    // 🔹 loading por seção
    loadingData: false,
    loadingBanners: false,
    loadingHighlights: false,
    loadingVisitasParceiro: false, // 👈 NOVO

    // 🔹 erro por seção
    dataError: null,
    bannersError: null,
    highlightsError: null,
    visitasParceiroError: null, // 👈 NOVO
  },

  reducers: {
    clearHome(state) {
      state.data = null;
      state.banners = [];
      state.highlights = [];
      state.visitasParceiro = []; // 👈 limpar também

      state.dataError = null;
      state.bannersError = null;
      state.highlightsError = null;
      state.visitasParceiroError = null;

      return homeSlice.initialState; // reset completo do estado para garantir limpeza total
    },
  },

  extraReducers: (builder) => {
    builder

      // 🔹 HOME
      .addCase(fetchHomeData.pending, (state) => {
        state.loadingData = true;
        state.dataError = null;
      })
      .addCase(fetchHomeData.fulfilled, (state, action) => {
        state.loadingData = false;
        state.data = action.payload;
      })
      .addCase(fetchHomeData.rejected, (state, action) => {
        state.loadingData = false;
        state.dataError = action.payload;
      })

      // 🔹 BANNERS
      .addCase(fetchHomeBanners.pending, (state) => {
        state.loadingBanners = true;
        state.bannersError = null;
      })
      .addCase(fetchHomeBanners.fulfilled, (state, action) => {
        state.loadingBanners = false;
        state.banners = action.payload;
      })
      .addCase(fetchHomeBanners.rejected, (state, action) => {
        state.loadingBanners = false;
        state.bannersError = action.payload;
      })

      // 🔹 DESTAQUES
      .addCase(fetchHomeHighlights.pending, (state) => {
        state.loadingHighlights = true;
        state.highlightsError = null;
      })
      .addCase(fetchHomeHighlights.fulfilled, (state, action) => {
        state.loadingHighlights = false;
        state.highlights = action.payload;
      })
      .addCase(fetchHomeHighlights.rejected, (state, action) => {
        state.loadingHighlights = false;
        state.highlightsError = action.payload;
      })

      // 🔹 VISITAS PARCEIRO 👇 NOVO BLOCO
      .addCase(fetchVisitasParceiro.pending, (state) => {
        state.loadingVisitasParceiro = true;
        state.visitasParceiroError = null;
      })
      .addCase(fetchVisitasParceiro.fulfilled, (state, action) => {
        state.loadingVisitasParceiro = false;
        state.visitasParceiro = action.payload;
      })
      .addCase(fetchVisitasParceiro.rejected, (state, action) => {
        state.loadingVisitasParceiro = false;
        state.visitasParceiroError = action.payload;
      });
  },
});

export const { clearHome } = homeSlice.actions;
export default homeSlice.reducer;
