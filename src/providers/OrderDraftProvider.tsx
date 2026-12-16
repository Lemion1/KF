import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { CatalogProduct } from '../data/catalog';

export type DestinationScope = 'pekanbaru' | 'luar-kota';

export interface OrderDraftState {
  eventCategory: string;
  boardType: string;
  selectedProductCode: string;
  selectedProductName: string;
  greetingText: string;
  senderName: string;
  deliveryPreset: string;
  deliverySchedule: string;
  destinationScope: DestinationScope;
  pekanbaruArea: string;
  locationAddress: string;
  includeLogo: boolean;
  needInvoice: boolean;
}

const STORAGE_KEY = 'kaciow_order_draft_v1';

export const defaultOrderDraft: OrderDraftState = {
  eventCategory: 'Wedding',
  boardType: 'Papan Single',
  selectedProductCode: '',
  selectedProductName: '',
  greetingText: '',
  senderName: '',
  deliveryPreset: '',
  deliverySchedule: '',
  destinationScope: 'pekanbaru',
  pekanbaruArea: '',
  locationAddress: '',
  includeLogo: false,
  needInvoice: false,
};

function loadSavedDraft(): OrderDraftState {
  if (typeof window === 'undefined') {
    return defaultOrderDraft;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultOrderDraft;

    const parsed = JSON.parse(raw) as Partial<OrderDraftState>;
    if (!parsed || typeof parsed !== 'object') {
      return defaultOrderDraft;
    }

    return {
      eventCategory:
        typeof parsed.eventCategory === 'string' && parsed.eventCategory
          ? parsed.eventCategory
          : defaultOrderDraft.eventCategory,
      boardType:
        typeof parsed.boardType === 'string' && parsed.boardType
          ? parsed.boardType
          : defaultOrderDraft.boardType,
      selectedProductCode:
        typeof parsed.selectedProductCode === 'string' ? parsed.selectedProductCode : '',
      selectedProductName:
        typeof parsed.selectedProductName === 'string' ? parsed.selectedProductName : '',
      greetingText: typeof parsed.greetingText === 'string' ? parsed.greetingText : '',
      senderName: typeof parsed.senderName === 'string' ? parsed.senderName : '',
      deliveryPreset: typeof parsed.deliveryPreset === 'string' ? parsed.deliveryPreset : '',
      deliverySchedule: typeof parsed.deliverySchedule === 'string' ? parsed.deliverySchedule : '',
      destinationScope:
        parsed.destinationScope === 'luar-kota' ? 'luar-kota' : defaultOrderDraft.destinationScope,
      pekanbaruArea: typeof parsed.pekanbaruArea === 'string' ? parsed.pekanbaruArea : '',
      locationAddress: typeof parsed.locationAddress === 'string' ? parsed.locationAddress : '',
      includeLogo: Boolean(parsed.includeLogo),
      needInvoice: Boolean(parsed.needInvoice),
    };
  } catch {
    return defaultOrderDraft;
  }
}

interface OrderDraftContextValue {
  draft: OrderDraftState;
  updateDraft: (patch: Partial<OrderDraftState>) => void;
  resetDraft: () => void;
  clearSelectedProduct: () => void;
  selectCatalogProduct: (product: CatalogProduct) => void;
  selectQuickIntent: (category: string, options?: { urgent?: boolean }) => void;
}

const OrderDraftContext = createContext<OrderDraftContextValue>({
  draft: defaultOrderDraft,
  updateDraft: () => {},
  resetDraft: () => {},
  clearSelectedProduct: () => {},
  selectCatalogProduct: () => {},
  selectQuickIntent: () => {},
});

export function OrderDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<OrderDraftState>(loadSavedDraft);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota or private-mode restrictions safely.
    }
  }, [draft]);

  const updateDraft = useCallback((patch: Partial<OrderDraftState>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetDraft = useCallback(() => {
    setDraft(defaultOrderDraft);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors safely.
    }
  }, []);

  const clearSelectedProduct = useCallback(() => {
    setDraft((prev) => ({
      ...prev,
      selectedProductCode: '',
      selectedProductName: '',
    }));
  }, []);

  const selectCatalogProduct = useCallback((product: CatalogProduct) => {
    setDraft((prev) => ({
      ...prev,
      eventCategory: product.category,
      boardType: product.boardType,
      selectedProductCode: product.code,
      selectedProductName: product.name,
    }));
  }, []);

  const selectQuickIntent = useCallback(
    (category: string, options?: { urgent?: boolean }) => {
      setDraft((prev) => ({
        ...prev,
        eventCategory: category,
        ...(options?.urgent
          ? {
              deliveryPreset: 'Secepatnya (Darurat)',
              deliverySchedule: 'Secepatnya (Prioritas Darurat)',
            }
          : {}),
      }));
    },
    [],
  );

  return (
    <OrderDraftContext.Provider
      value={{
        draft,
        updateDraft,
        resetDraft,
        clearSelectedProduct,
        selectCatalogProduct,
        selectQuickIntent,
      }}
    >
      {children}
    </OrderDraftContext.Provider>
  );
}

export function useOrderDraft() {
  return useContext(OrderDraftContext);
}
