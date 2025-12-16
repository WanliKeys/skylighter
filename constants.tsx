import { FireworkId, FireworkOption } from './types';
import { Heart, Star, CircleDot, Sparkles, MoveDownLeft, Flower2 } from 'lucide-react';
import React from 'react';

export const MAX_DAILY_ATTEMPTS = 3;
export const COOLDOWN_SECONDS = 30;

export const FIREWORK_OPTIONS: FireworkOption[] = [
  {
    id: FireworkId.HEART,
    name: "爱心烟花",
    description: "浪漫心形，传递爱意",
    color: "text-pink-500",
    iconName: "Heart"
  },
  {
    id: FireworkId.STAR,
    name: "五角星",
    description: "闪耀夜空，梦想成真",
    color: "text-yellow-400",
    iconName: "Star"
  },
  {
    id: FireworkId.RING,
    name: "环形礼花",
    description: "圆满如意，环环相扣",
    color: "text-blue-400",
    iconName: "CircleDot"
  },
  {
    id: FireworkId.CLASSIC,
    name: "经典绽放",
    description: "璀璨金光，大气磅礴",
    color: "text-orange-400",
    iconName: "Sparkles"
  },
  {
    id: FireworkId.METEOR,
    name: "流星雨",
    description: "许愿时刻，好运连连",
    color: "text-purple-400",
    iconName: "MoveDownLeft"
  },
  {
    id: FireworkId.FLOWER,
    name: "花朵烟花",
    description: "繁花似锦，春意盎然",
    color: "text-red-400",
    iconName: "Flower2"
  }
];

export const getIconComponent = (iconName: string, className?: string) => {
  const props = { className: className || "w-8 h-8" };
  switch (iconName) {
    case 'Heart': return <Heart {...props} />;
    case 'Star': return <Star {...props} />;
    case 'CircleDot': return <CircleDot {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'MoveDownLeft': return <MoveDownLeft {...props} />;
    case 'Flower2': return <Flower2 {...props} />;
    default: return <Sparkles {...props} />;
  }
};
