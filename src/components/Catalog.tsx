import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import ProductCard from './ProductCard';
import { products } from '../data/products';

export default function Catalog() {
  // 1. ESTADOS (Adicionamos selectedBrand)
  const [query, setQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedAro, setSelectedAro] = useState('all');
  const [selectedFuracao, setSelectedFuracao] = useState('all');

  // 2. OPÇÕES DINÂMICAS (Adicionamos marcas)
  const brandOptions = useMemo(() => {
    const brands = new Set(products.map(p => p.brand).filter(Boolean));
    return Array.from(brands).sort();
  }, []);

  const aroOptions = useMemo(() => {
    const aros = new Set(products.map(p => p.aro));
    return Array.from(aros).sort((a, b) => a - b);
  }, []);

  const furacaoOptions = useMemo(() => {
    const furacoes = new Set(products.map(p => p.furacao).filter(Boolean));
    return Array.from(furacoes).sort();
  }, []);

  // 3. CONFIGURAÇÃO TURBINADA DO FUSE.JS
  const fuse = useMemo(() => new Fuse(products, {
    keys: [
      { name: 'name', weight: 2 },     // Nome tem mais importância
      { name: 'brand', weight: 1.5 },  // Marca é muito importante
      { name: 'sku', weight: 1 },
      { name: 'tags', weight: 1 }
    ],
    threshold: 0.4,           // Aumentamos levemente para ser mais "permissivo"
    ignoreLocation: true,     // Busca a palavra em qualquer lugar do texto
    useExtendedSearch: true,  // Permite buscas mais complexas
    findAllMatches: true
  }), []);

  // 4. LÓGICA DE FILTRAGEM
  const filteredProducts = useMemo(() => {
    // Primeiro, aplicamos a busca por texto
    let result = query.trim()
      ? fuse.search(query).map(res => res.item)
      : products;

    // Depois, aplicamos os filtros fixos (Marca, Aro, Furação)
    return result.filter(p => {
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (selectedAro !== 'all' && p.aro !== Number(selectedAro)) return false;
      if (selectedFuracao !== 'all' && p.furacao !== selectedFuracao) return false;
      return true;
    });
  }, [query, selectedBrand, selectedAro, selectedFuracao, fuse]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      {/* --- BARRA DE BUSCA E FILTROS --- */}
      <div className="space-y-4">
        {/* Input de Texto */}
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
               xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            placeholder="Ex: Fiat Ferro, Aro 14, Castelinho..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-lg border border-border bg-card
                       text-card-foreground placeholder:text-muted-foreground text-sm
                       focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
          />
        </div>

        {/* Seletores (Grid de 3 colunas agora) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Filtro de Marca */}
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="h-10 rounded-md border border-border bg-card text-card-foreground text-sm px-3 focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            <option value="all">Todas as Marcas</option>
            {brandOptions.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>

          {/* Filtro de Aro */}
          <select
            value={selectedAro}
            onChange={(e) => setSelectedAro(e.target.value)}
            className="h-10 rounded-md border border-border bg-card text-card-foreground text-sm px-3 focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            <option value="all">Todos os Aros</option>
            {aroOptions.map(aro => (
              <option key={aro} value={aro}>Aro {aro}</option>
            ))}
          </select>

          {/* Filtro de Furação */}
          <select
            value={selectedFuracao}
            onChange={(e) => setSelectedFuracao(e.target.value)}
            className="h-10 rounded-md border border-border bg-card text-card-foreground text-sm px-3 focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            <option value="all">Todas Furações</option>
            {furacaoOptions.map(furacao => (
              <option key={furacao} value={furacao}>{furacao}</option>
            ))}
          </select>
        </div>
      </div>

      {/* --- LISTA DE PRODUTOS --- */}
      <div className="grid grid-cols-1 gap-3">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
            <p className="text-muted-foreground">Nenhum produto encontrado com estes termos.</p>
            <button
              onClick={() => {setQuery(''); setSelectedBrand('all'); setSelectedAro('all'); setSelectedFuracao('all');}}
              className="text-primary text-sm font-bold mt-2 hover:underline cursor-pointer"
            >
              Limpar todos os filtros
            </button>
          </div>
        ) : (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  );
}