import { BurgerIngredientsUI } from '@ui';
import { useMemo, useState, useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

import { useSelector } from '@services/store';

import type { TIngredient, TTabMode } from '@utils-types';
export const BurgerIngredients = (): React.JSX.Element => {
  const [currentTab, setCurrentTab] = useState<TTabMode>('bun');
  const titleBunRef = useRef<HTMLHeadingElement>(null);
  const titleMainRef = useRef<HTMLHeadingElement>(null);
  const titleSaucesRef = useRef<HTMLHeadingElement>(null);
  const ingredients = useSelector((state) => state.ingredients.items);
  const [bunsRef, inViewBuns] = useInView({ threshold: 0 });
  const [mainsRef, inViewFilling] = useInView({ threshold: 0 });
  const [saucesRef, inViewSauces] = useInView({ threshold: 0 });
  useEffect(() => {
    if (inViewBuns) setCurrentTab('bun');
    else if (inViewSauces) setCurrentTab('sauce');
    else if (inViewFilling) setCurrentTab('main');
  }, [inViewBuns, inViewFilling, inViewSauces]);
  const onTabClick = (tab: string): void => {
    setCurrentTab(tab as TTabMode);
    (
      ({ bun: titleBunRef, main: titleMainRef, sauce: titleSaucesRef })[tab] ??
      titleBunRef
    ).current?.scrollIntoView({ behavior: 'smooth' });
  };
  const buns = useMemo(
    () => ingredients.filter((item: TIngredient) => item.type === 'bun'),
    [ingredients]
  );
  const mains = useMemo(
    () => ingredients.filter((item: TIngredient) => item.type === 'main'),
    [ingredients]
  );
  const sauces = useMemo(
    () => ingredients.filter((item: TIngredient) => item.type === 'sauce'),
    [ingredients]
  );
  return (
    <BurgerIngredientsUI
      {...{
        currentTab,
        buns,
        mains,
        sauces,
        titleBunRef,
        titleMainRef,
        titleSaucesRef,
        bunsRef,
        mainsRef,
        saucesRef,
        onTabClick,
      }}
    />
  );
};
