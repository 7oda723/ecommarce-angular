
interface Icart {
length: any;
totalCartPrice: any;
products: any;
  status: string;
  message: string;
  numOfCartItems: number;
  cartId: null;
  data: Data;
}

interface Data {
  products: any[];
  totalCartPrice: number;
}

// export interface Icart {
//   products: {
//     _id: string;
//     count: number;
//     price: number;
//     product: {
//       title: string;
//       imageCover: string;
//       category?: {
//         name: string;
//       };
//     };
//   }[];
//   totalCartPrice: number;
// }