'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export interface ProductItem {
  title: string;
  category: string;
  tagline: string;
  description: string;
  status: string;
  statusType: 'active' | 'building' | 'soon';
  technologies: string[];
  href?: string;
  ctaLabel?: string;
  featured?: boolean;
  image: string;
  imageAlt?: string;
}

interface ProductCardProps {
  product: ProductItem;
  index?: number;
}

const statusStyles = {
  active:
    'bg-emerald-50/95 text-emerald-700 border-emerald-200/80',
  building:
    'bg-primary-light/95 text-primary border-border-accent',
  soon: 'bg-white/95 text-muted border-border',
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const isFeatured = product.featured;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:border-[#C4B5FD] hover:shadow-xl hover:shadow-primary/10 ${
        isFeatured
          ? 'border-border-accent bg-linear-to-b from-white to-surface'
          : 'border-border'
      }`}
    >
      {/* Compact 16:9 Preview Stage */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] bg-size-[14px_14px]"
        />

        {/* Status Pill */}
        <div className="absolute right-3 top-3 z-10">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md ${statusStyles[product.statusType]}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                product.statusType === 'active'
                  ? 'bg-emerald-500 animate-pulse'
                  : 'bg-primary'
              }`}
            />
            {product.status}
          </span>
        </div>

        {product.image ? (
          <Image
            src={product.image}
            alt={product.imageAlt || `${product.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-accent bg-primary-light text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
        )}
      </div>

      {/* Compact Content Body */}
      <div className="flex grow flex-col justify-between p-5">
        <div>
          {/* <span className="inline-block rounded-full bg-primary-light px-2.5 py-0.5 text-[11px] font-semibold text-primary">
            {product.category}
          </span> */}

          <h3 className="text-xl font-bold tracking-tight text-heading">
            {product.title}
          </h3>

          <p className="mt-1 text-sm font-medium text-heading/90">
            {product.tagline}
          </p>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-body">
            {product.description}
          </p>

          {/* Compact Tech Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-border-subtle bg-surface-alt px-2.5 py-0.5 text-[11px] font-medium text-muted"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Clean Single Footer Action */}
        {product.href && (
          <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
            <Link
              href={product.href}
              className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              <span>{product.ctaLabel || `Explore ${product.title}`}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </Link>

            <span className="text-[11px] font-medium text-muted">
              {product.statusType === 'active'
                ? 'Production Ready'
                : 'In Incubation'}
            </span>
          </div>
        )}
      </div>
    </motion.article>
  );
}