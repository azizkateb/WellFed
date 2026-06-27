'use client';

import Stagger from '@/components/animations/Stagger';
import { useI18n } from '@/i18n/I18nProvider';
import { recipeAssets } from '@/data/content';
import { Squiggle } from '@/components/ui/Decor';

type RecipeItem = { tag: string; name: string };

export default function Recipes() {
  const { t, tArr } = useI18n();
  const items = tArr<RecipeItem>('recipes.items');

  return (
    <section id="recipes" className="recipes">
      <div className="container">
        <Squiggle className="recipes-squiggle" />
        <h2 className="sec-title">{t('recipes.title')}</h2>
        <Stagger className="recipe-grid">
          {recipeAssets.map((r, i) => (
            <article key={i} data-stagger className="recipe-card">
              <div className="food recipe-food"><img src={r.image} alt={items[i]?.name ?? ''} width="400" height="360" loading="lazy" /></div>
              <span className="tag">{items[i]?.tag}</span>
              <h3>{items[i]?.name}</h3>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
