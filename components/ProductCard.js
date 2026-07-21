import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product, priority = false }) {
  return (
    <Link href={`/products/${product.slug}`} className="card">
      <div className="card__media">
        {product.thumbnail && (
          <Image
            src={product.thumbnail}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
          />
        )}
        <span className="tag card__tag">{product.categoryLabel}</span>
        {product.soldOut && <span className="badge-soldout">Sold out</span>}
      </div>
      <div className="card__body">
        <h3 className="card__title">{product.name}</h3>
        <p className="card__desc">{product.shortDescription}</p>
        <p className="card__price">{product.priceDisplay}</p>
      </div>
    </Link>
  );
}
