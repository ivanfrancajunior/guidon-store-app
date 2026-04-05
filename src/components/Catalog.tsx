import { useState, useMemo } from "react";
import Fuse from "fuse.js";
import ProductCard from "./ProductCard";
import { products } from "../data/products";

export default function Catalog() {
  // 1. ESTADOS (O que o usuário digitou ou selecionou)
  const [query, setQuery] = useState("");
  const [selectedAro, setSelectedAro] = useState("all");
  const [selectedFuracao, setSelectedFuracao] = useState("all");

  // 2. OPÇÕES DOS SELECTS (Pegamos dinamicamente do JSON, sem repetição)
  const aroOptions = useMemo(() => {
    const aros = new Set(products.map((p) => p.aro));
    return Array.from(aros).sort((a, b) => a - b);
  }, []);

  const furacaoOptions = useMemo(() => {
    const furacoes = new Set(products.map((p) => p.furacao));
    // Removemos valores vazios caso existam no JSON
    return Array.from(furacoes).filter(Boolean).sort();
  }, []);

  // 3. CONFIGURAÇÃO DA BUSCA INTELIGENTE (Fuse.js)
  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: ["sku", "name", "brand", "tags"],
        threshold: 0.3, // 0.0 é exato, 1.0 acha qualquer coisa. 0.3 perdoa pequenos erros de digitação
      }),
    [],
  );

  // 4. LÓGICA DE FILTRAGEM (O "Motor" que junta tudo)
  const filteredProducts = useMemo(() => {
    // 4.1. Filtro de Texto (Fuse.js)
    let result = query.trim()
      ? fuse.search(query).map((res) => res.item)
      : products;

    // 4.2. Filtro de Regras de Negócio e Selects
    return result.filter((p) => {
      // Regra de Ouro: Ocultar sem estoque
      // if (p.quantity <= 0) return false;

      // Filtro de Aro
      if (selectedAro !== "all" && p.aro !== Number(selectedAro)) return false;

      // Filtro de Furação
      if (selectedFuracao !== "all" && p.furacao !== selectedFuracao)
        return false;

      return true;
    });
  }, [query, selectedAro, selectedFuracao, fuse]);

  return (
    <div className='w-full max-w-2xl mx-auto space-y-8'>
      {/* --- BARRA DE BUSCA E FILTROS --- */}
      <div className='space-y-4'>
        {/* Input de Texto */}
        <div className='relative'>
          <svg
            className='absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground'
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <circle cx='11' cy='11' r='8' />
            <path d='m21 21-4.3-4.3' />
          </svg>
          <input
            type='text'
            placeholder='Busque por SKU, Marca, Modelo...'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className='w-full h-12 pl-12 pr-4 rounded-lg border border-border bg-card
                       text-card-foreground placeholder:text-muted-foreground text-sm
                       focus:outline-none focus:ring-2 focus:ring-ring transition-colors'
          />
        </div>

        {/* Selects de Aro e Furação */}
        <div className='grid grid-cols-2 gap-3'>
          <select
            value={selectedAro}
            onChange={(e) => setSelectedAro(e.target.value)}
            className='h-10 rounded-md border border-border bg-card text-card-foreground text-sm px-3 focus:outline-none focus:ring-2 focus:ring-ring'
          >
            <option value='all'>Todos os aros</option>
            {aroOptions.map((aro) => (
              <option key={aro} value={aro}>
                Aro {aro}
              </option>
            ))}
          </select>

          <select
            value={selectedFuracao}
            onChange={(e) => setSelectedFuracao(e.target.value)}
            className='h-10 rounded-md border border-border bg-card text-card-foreground text-sm px-3 focus:outline-none focus:ring-2 focus:ring-ring'
          >
            <option value='all'>Todas as furações</option>
            {furacaoOptions.map((furacao) => (
              <option key={furacao} value={furacao}>
                {furacao}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* --- LISTA DE PRODUTOS --- */}
      <div className='space-y-3'>
        {filteredProducts.length === 0 ? (
          <div className='text-center py-8 text-muted-foreground'>
            Nenhuma roda ou pneu encontrado com estes filtros.
          </div>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  );
}
