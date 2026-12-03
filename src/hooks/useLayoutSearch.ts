import { useOutletContext } from 'react-router-dom';

export interface LayoutOutletContext {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

export function useLayoutSearch(): LayoutOutletContext {
  return useOutletContext<LayoutOutletContext>();
}
