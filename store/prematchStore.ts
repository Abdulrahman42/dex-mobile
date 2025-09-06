import { PrematchCardType } from "@/type/prematch";
import { create } from "zustand";



const initialData: PrematchCardType[] = [
  {
    id: 0,
    code: "",
    name: "",
    status: "",
    orderId: 0,
    customer: "",
    orderDate: "",
    origin: "",
    destination: "",
    fleetType: "",
    vehicle: {
      id: 0,
      brand: "",
      model: "",
      modelYear: "",
      vehicleNumber: "",
    },
  },
];

type PrematchState = {
  dataPrematch: PrematchCardType[];
  setDataPrematch: (
    data: PrematchCardType[] | ((prev: PrematchCardType[]) => PrematchCardType[])
  ) => void;
};

export const usePrematchStore = create<PrematchState>((set) => ({
  dataPrematch: initialData,
  setDataPrematch: (updater) =>
    set((state) => ({
      dataPrematch:
        typeof updater === "function" ? updater(state.dataPrematch) : updater,
    })),
}));