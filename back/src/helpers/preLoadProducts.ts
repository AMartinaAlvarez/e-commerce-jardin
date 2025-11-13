import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
  {
    id: 1,
    name: "Kit Jardineria Herramientas 5 Pzs Para Huerta Tramontina Naranja",
    price: 699,
    description:
      "No hay nada como tener utensilios prácticos para las tareas en tu patio trasero, los momentos en el jardín serán mucho más agradables si dispones de productos prácticos desarrollados especialmente para que cuides el. Mantener tu jardín o huerta luciendo hermoso es mas fácil de lo que crees, solo necesitas tener la herramienta adecuada.",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_938840-MLA92848657589_092025-F.webp",
    categoryId: 1,
    stock: 10,
  },
  {
    id: 2,
    name: "Combo Pala Ancha + Pala Corazón Tramontina Pp Negro",
    price: 999,
    description:
      "La combinación perfecta para quienes buscan calidad y funcionalidad en su actividad. El Combo Pala ancha y Pala Corazón de Tramontina es un conjunto diseñado para facilitar diversas tareas en el hogar o en obras, proporcionando una herramienta eficiente y duradera.",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_872720-MLA94023323175_102025-F.webp",
    categoryId: 2,
    stock: 10,
  },
  {
    id: 3,
    name: "Semillas Cesped Gramilla Siempre Verde 4 Estaciones X 20 Kg",
    price: 799,
    description:
      "La mezcla perfecta de las mejores variedades de semillas de cesped. Ideal para cualquier parque, campo o jardin. ¡¡Se mantiene verde todo el año!!",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_755621-MLA83414481669_032025-F.webp",
    categoryId: 3,
    stock: 10,
  },
  {
    id: 4,
    name: "Delimitador De Jardin, Borde Plastico Para Canteros 20mts",
    price: 399,
    description:
      "Adecuado para mas tipos de suelo: el borde del borde del paisaje tambien se puede usar en terrenos irregulares e inclinados siempre que siga el metodo de instalacion adecuado",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_753312-MLA81923759133_012025-F.webp",
    categoryId: 4,
    stock: 10,
  },
  {
    id: 5,
    name: "Stipa Tenuissima 3lts Graminea Cantero Paisajismo Bordes",
    price: 249,
    description:
      "Nombre comun: Stipa Nasella, Stipa  Follaje: Graminea, perenne. sus hojas son delgadas y largas de color verde, crece hasta 1mts Flor: las flores se agrupan en inflorescencias en forma de espiga Ubicacion: pleno sol, buen drenaje, riego moderado",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_627718-MLA74377909380_022024-F.webp",
    categoryId: 5,
    stock: 10,
  },
  { id: 6,
    name: "Combo Maceta Plástica Rotomoldeada Marca Amalfi Modelo Copa N70 en 149 litros + N55 en 73 litros + N40 en 29 litros Con Plato Para cada medida Color Blanco",
    price: 99,
    description:
      "Este combo incluye tres macetas rotomoldeadas de la marca Amalfi, modelos Copa N70 (149 L), N55 (73 L) y N40 (29 L), cada una con su plato correspondiente.Fabricadas en plástico resistente, son livianas, duraderas y perfectas para interiores o exteriores.Color: blanco.",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_882604-MLA96073485733_102025-F.webp",
    categoryId: 6,
    stock: 10,
  },
];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(productsToPreLoad)
      .execute();
  console.log("Products preloaded");
};
