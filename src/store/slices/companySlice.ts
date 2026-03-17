import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CompanyState } from '@/types';
import {
  MOCK_COMPANY_META, MOCK_STATS, MOCK_TEAM, MOCK_JOBS, MOCK_MILESTONES,
  MOCK_PRODUCTS, MOCK_CULTURE_VALUES, MOCK_PERKS, MOCK_NEWS,
  MOCK_TESTIMONIALS, MOCK_GALLERY, MOCK_POSTS,
} from '@/constants/company.data';

const initialState: CompanyState = {
  meta:          MOCK_COMPANY_META,
  stats:         MOCK_STATS,
  team:          MOCK_TEAM,
  jobs:          MOCK_JOBS,
  milestones:    MOCK_MILESTONES,
  products:      MOCK_PRODUCTS,
  cultureValues: MOCK_CULTURE_VALUES,
  perks:         MOCK_PERKS,
  news:          MOCK_NEWS,
  testimonials:  MOCK_TESTIMONIALS,
  gallery:       MOCK_GALLERY,
  posts:         MOCK_POSTS,
  isLoading:     false,
  error:         null,
  lastFetched:   null,
};

export const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    setCompanyData:     (s, a: PayloadAction<Partial<CompanyState>>) => Object.assign(s, a.payload),
    incrementFollowers: (s)                                           => { s.meta.followers += 1; },
    decrementFollowers: (s)                                           => { s.meta.followers -= 1; },
    setLoading:         (s, a: PayloadAction<boolean>)               => { s.isLoading   = a.payload; },
    setError:           (s, a: PayloadAction<string | null>)         => { s.error       = a.payload; },
    setLastFetched:     (s)                                           => { s.lastFetched = new Date().toISOString(); },
  },
});

export const {
  setCompanyData, incrementFollowers, decrementFollowers,
  setLoading, setError, setLastFetched,
} = companySlice.actions;

export default companySlice.reducer;
