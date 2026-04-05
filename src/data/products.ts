import estoqueData from './estoque.json';

export interface RawProductJSON {
  "ID"?: number; // Não vamos mais depender do ID do sistema
  "Código (SKU)": string | null;
  "Descrição": string;
  "Preço": string;
  "Estoque": string;
  "URL imagem 1": string;
  "URL imagem externa 1": string | null;
  "Marca": string;
  "Descrição complementar": string;
  "Aro": number;
  "Furacao": string;
}

export interface Product {
  id: string; // Nosso novo ID garantido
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

export function mapRawToProduct(rawItems: RawProductJSON[]): Product[] {
  // Adicionamos o "index" que é a posição exata (0, 1, 2...) do item no array
  return rawItems.map((item, index) => ({

    // 1. CRIAMOS NOSSO PRÓPRIO ID (ex: PROD-1, PROD-2, PROD-3...)
    id: `PROD-${index + 1}`,

    // 2. Proteção extra: se o SKU vier nulo ou vazio, avisamos na tela
    sku: item["Código (SKU)"] || "SKU NÃO INFORMADO",

    name: item["Descrição"],
    brand: item["Marca"],
    aro: item["Aro"],
    furacao: item["Furacao"],
    quantity: parseInt(item["Estoque"].replace(',', '.')),
    price: parseFloat(item["Preço"].replace('.', '').replace(',', '.')),
    image: item["URL imagem 1"],
    descComplementar: item["Descrição complementar"],
    tags: [(item["Marca"] || "").toLowerCase(), item["Furacao"], `aro ${item["Aro"]}`]
  }));
}

export const products: Product[] = mapRawToProduct(estoqueData as RawProductJSON[]);