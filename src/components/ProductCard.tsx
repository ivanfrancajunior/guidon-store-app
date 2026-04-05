import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Monta a linha de detalhes técnicos
  const detailLine = [product.brand, `Aro ${product.aro}`, product.furacao]
    .filter(Boolean)
    .join(" / ");

  // Copia o SKU e evita que o clique no botão navegue para a página do produto
  const handleCopySku = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(product.sku);
  };

  // Verifica se está sem estoque
  const isOutOfStock = product.quantity < 1;

  return (
    <a
      href={`/produto/${product.id}`}
      className={`flex items-center gap-4 p-3 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors ${
        isOutOfStock ? "opacity-50 grayscale" : ""
      }`}
    >
      <img
        src={product.image}
        alt={product.name}
        loading='lazy'
        className='w-20 h-20 md:w-24 md:h-24 rounded-md object-cover shrink-0 bg-white'
      />

      <div className='min-w-0 flex-1 space-y-0.5'>
        {/* 1. NOME VEM PRIMEIRO */}
        <p className='font-bold text-card-foreground text-sm md:text-base truncate'>
          {product.name}
        </p>

        {/* 2. SKU LOGO ABAIXO DO NOME */}
        <div className='flex items-center gap-2'>
          <span className='text-xs md:text-sm text-muted-foreground truncate font-medium'>
            SKU: {product.sku}
          </span>
          <button
            onClick={handleCopySku}
            className='text-muted-foreground hover:text-primary transition-colors shrink-0 cursor-pointer'
            aria-label='Copiar SKU'
            title='Copiar SKU'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='14'
              height='14'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <rect width='14' height='14' x='8' y='8' rx='2' ry='2' />
              <path d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' />
            </svg>
          </button>
        </div>

        {/* 3. LINHA DE DETALHES (Marca / Aro / Furação) */}
        <p className='text-xs text-muted-foreground truncate mt-1'>
          {detailLine}
        </p>

        {/* 4. ESTOQUE E PREÇO */}
        <div className='flex items-center gap-3 pt-2'>
          <span className='text-xs text-muted-foreground'>
            Estoque:{" "}
            <span
              className={`font-semibold ${isOutOfStock ? "text-red-500" : "text-card-foreground"}`}
            >
              {product.quantity}
            </span>
          </span>
          <span className='text-sm font-bold text-primary'>
            R${" "}
            {product.price.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>
    </a>
  );
}
