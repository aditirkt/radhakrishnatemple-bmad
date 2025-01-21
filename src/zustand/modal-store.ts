import { create } from 'zustand';

export enum ModalViews {
  SIGN_IN = 'sign-in',
}

type ModalStore = {
  open: boolean;
  view: ModalViews;
  handleModalOpen: (open: boolean, view?: ModalViews) => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  open: false,
  view: ModalViews.SIGN_IN,
  handleModalOpen: (open, view = ModalViews.SIGN_IN) => {
    set({ open });
    set({ view });
  },
}));
