import api from "@/services/api";
import { usePrematchStore } from "@/store/prematchStore";
import { PrematchAPIType } from "@/type/prematch";
import { useEffect } from "react";
import { useAuth } from "./useAuth";

export function usePrematch() {
  const { dataPrematch, setDataPrematch } = usePrematchStore();
  const { contactId } = useAuth();
  const fetchPrematch = async () => {
    try {
      const res = await api.get<PrematchAPIType>(
        `/prematch?page=${1}&size=${10}&driverId=${contactId}`
      );
      const items = res.data?.data ?? []; // ambil array dari field "data"
      const data = items.map((item) => {
        const order = item.order;

        // cari product type 2
        const productDetail = order?.orderDetails?.find(
          (d) => d.product?.productType === 2
        )?.product;

        return {
          id: item.id,
          code: order?.code ?? "",
          name: item.driver?.name ?? "",
          status: item.status ?? "",
          orderId: order?.id ?? 0,
          customer: order?.customer?.name ?? "",
          orderDate: order?.createdAt ?? "",
          origin: productDetail?.origin?.name ?? "",
          destination: productDetail?.destination?.name ?? "",
          fleetType: productDetail?.fleetType?.name ?? "",
          vehicle: item.vehicle,
        };
      });
      setDataPrematch(data);
      return res.data;
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPrematch();
  }, []);

  return { fetchPrematch, dataPrematch };
}
