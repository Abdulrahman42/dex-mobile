export type PrematchAPIType = {
  data: {
    id: number;
    status: string;
    notes: string | null;
    startDate: string;
    arrivedAt: string;
    deletedAt: string | null;
    order: {
      createdAt: string;
      id: number;
      code: string;
      pricelist: string;
      paymentTerms: string;
      pickupAddress: string;
      dropAddress: string;
      notes: string;
      orderDetails: {
        product: {
          id: number;
          code: string;
          sla: string | null;
          productType: number;
          loadType: string | null;
          distance: string | null;
          deliveryTime: string | null;
          toonage: number;
          origin: {
            name: string;
          };
          destination: {
            name: string;
          };
          fleetType: {
            name: string;
          };
        };
      }[];
      customer: {
        id: number;
        name: string;
        addresses: {
          address: string;
          city: string;
          postalCode: string;
        }[];
      };
      salesPerson: {
        id: number;
        name: string;
      };
    };
    vehicle: {
      id: number;
      brand: string;
      model: string;
      modelYear: string;
      vehicleNumber: string;
    };
    driver: {
      id: number;
      name: string;
      email: string | null;
    };
  }[];
  total: number;
};

export type PrematchCardType = {
  id: number;
  code: string;
  name: string;
  status: string;
  orderId: number;
  customer: string;
  orderDate: string;
  origin: string;
  destination: string;
  fleetType: string;
  vehicle: {
    id: number;
    brand: string;
    model: string;
    modelYear: string;
    vehicleNumber: string;
  };
};
