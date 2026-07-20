import { useEffect, useRef } from "react";
import { PRODUCTS, type Product } from "../../data/products";
import type { Direction } from "../../hooks/useSceneMachine";
import styles from "../scenes.module.css";

interface Props {
  activeStep: number;
  direction: Direction;
  isMobile: boolean;
  registerScrollEl: (el: HTMLElement | null) => void;
}

function VisitPill({ href }: { href: string }) {
  return (
    <a className={styles.primaryBtn} href={href} target="_blank" rel="noreferrer">
      Visit site
    </a>
  );
}

function ProductCopy({ product }: { product: Product }) {
  return (
    <div className={styles.cardCopy}>
      <div className={styles.cardHead}>
        <div className={styles.cardBrand}>
          <img src={product.logo} alt="" aria-hidden="true" />
          <span>{product.name}</span>
        </div>
        <VisitPill href={product.link} />
      </div>
      <div className={styles.tags}>
        {product.tags.map((t) => (
          <span className={styles.tag} key={t}>
            {t}
          </span>
        ))}
      </div>
      <h3 className={styles.cardHeadline}>{product.headline}</h3>
      <p className={styles.cardDesc}>{product.description}</p>
    </div>
  );
}

export default function ProductsScene({ activeStep, direction, isMobile, registerScrollEl }: Props) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Register/unregister the mobile scroll container with the machine.
  useEffect(() => {
    if (isMobile) {
      registerScrollEl(scrollRef.current);
      return () => registerScrollEl(null);
    }
    return undefined;
  }, [isMobile, registerScrollEl]);

  if (isMobile) {
    return (
      <section className={styles.productsMobile} ref={scrollRef} aria-label="Products">
        {PRODUCTS.map((p) => (
          <article className={styles.mCard} key={p.id}>
            <div className={styles.cardVisual}>
              <img src={p.visual} alt={`${p.name} product`} loading="lazy" />
            </div>
            <div className={styles.cardHead}>
              <div className={styles.cardBrand}>
                <img src={p.logo} alt="" aria-hidden="true" />
                <span>{p.name}</span>
              </div>
              <VisitPill href={p.link} />
            </div>
            <div className={styles.tags}>
              {p.tags.map((t) => (
                <span className={styles.tag} key={t}>
                  {t}
                </span>
              ))}
            </div>
            <h3 className={styles.cardHeadline}>{p.headline}</h3>
            <p className={styles.cardDesc}>{p.description}</p>
          </article>
        ))}
      </section>
    );
  }

  // Desktop 3D deck: only the active card is fully visible; neighbours sit
  // faintly behind it to create a stacked-deck feel.
  return (
    <section className={styles.products} aria-label="Products">
      <div className={styles.deck}>
        {PRODUCTS.map((p, i) => {
          const isActive = i === activeStep;
          const isNeighbor = Math.abs(i - activeStep) === 1;
          let cls = styles.card;
          if (isActive) {
            cls = `${styles.card} ${direction === 1 ? styles.active : styles.activeBack}`;
          } else if (isNeighbor) {
            cls = `${styles.card} ${styles.behind}`;
          }
          return (
            <article key={p.id} className={cls} aria-hidden={!isActive}>
              <div className={styles.cardGrid}>
                <ProductCopy product={p} />
                <div className={styles.cardVisual}>
                  <img src={p.visual} alt={`${p.name} product`} loading="eager" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
