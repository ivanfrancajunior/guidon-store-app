// 1. Importamos o seu arquivo JSON inteiro direto para cá!
import estoqueData from "./estoque.json";

// 2. A interface exata de como o JSON vem do seu sistema
export interface RawProductJSON {
  ID: number;
  "Código (SKU)": string;
  Descrição: string;
  Preço: string;
  Estoque: string;
  "URL imagem 1": string;
  "URL imagem externa 1": string | null;
  Marca: string;
  "Descrição complementar": string;
  Aro: number;
  Furacao: string;
}

// 3. A interface limpa que o nosso Front-end (ProductCard) espera
export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  aro: number;
  furacao: string;
  quantity: number;
  price: number;
  image: string;
  tags: string[];
  descComplementar: string;
}

// 4. Função que "traduz" o JSON sujo para o formato limpo
export function mapRawToProduct(rawItems: RawProductJSON[]): Product[] {
  return rawItems.map((item) => ({
    id: String(item.ID),
    sku: item["Código (SKU)"],
    name: item["Descrição"],
    brand: item["Marca"],
    aro: item["Aro"],
    furacao: item["Furacao"],

    // Converte "1,00" para número inteiro (1)
    quantity: parseInt(item["Estoque"].replace(",", ".")),

    // Converte "671,07" para número decimal (671.07)
    price: parseFloat(item["Preço"].replace(".", "").replace(",", ".")),

    image: item["URL imagem 1"],

    descComplementar: item["Descrição complementar"],

    // Tags para o Fuse.js buscar melhor
    tags: [item["Marca"].toLowerCase(), item["Furacao"], `aro ${item["Aro"]}`],
  }));
}

// 5. Exportamos a lista aplicando nossa função de tradução em cima do arquivo JSON importado!
export const products: Product[] = mapRawToProduct(
  estoqueData as RawProductJSON[],
);
