import React from 'react';
import { Link } from 'react-router-dom';
import { Bike, Compass, GitCompare, Tag, ArrowUpRight } from 'lucide-react';
import Card from '../../Card';
import Badge from '../../Badge';

export const DEFAULT_QUICK_ACTIONS = [
  {
    title: 'Explore Bikes',
    description: 'Discover commuter, sports, and electric bikes across all price ranges.',
    href: '/bikes',
    icon: Bike,
    badge: 'Flagship Models'
  },
  {
    title: 'Find Showrooms',
    description: 'Locate authorized Premia, Arena, and standard dealers near your city.',
    href: '/showrooms',
    icon: Compass,
    badge: 'Authorized Hubs'
  },
  {
    title: 'Compare Models',
    description: 'Evaluate technical specifications, variants, and ex-showroom prices side-by-side.',
    href: '/compare',
    icon: GitCompare,
    badge: 'Spec Matrix'
  },
  {
    title: 'Promotional Offers',
    description: 'Review active festive discounts, exchange bonuses, and special finance rates.',
    href: '/offers',
    icon: Tag,
    badge: 'Exclusive Deals'
  }
];

/**
 * DashboardQuickTools
 * Renders the quick discovery tools card grid for catalogue, showroom locator, comparison, and offers.
 */
export const DashboardQuickTools = ({ quickActions = DEFAULT_QUICK_ACTIONS }) => {
  return (
    <section aria-labelledby="quick-actions-heading" className="space-y-4">
      <div className="space-y-1">
        <h2 id="quick-actions-heading" className="typography-h3 text-surface-100">
          Quick Discovery Tools
        </h2>
        <p className="typography-small text-muted-foreground text-xs md:text-sm">
          Direct access to catalogue exploration, dealership locator, and side-by-side vehicle comparison.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => {
          const ActionIcon = action.icon;
          return (
            <Link
              key={action.title}
              to={action.href}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-card"
            >
              <Card
                variant="default"
                interactive
                className="h-full flex flex-col justify-between p-5 border-border/80 group-hover:border-brand-red/50 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-card bg-surface-800 border border-border flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                      <ActionIcon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <Badge variant="outline" size="sm" className="text-[10px]">
                      {action.badge}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <h3 className="typography-body font-semibold text-surface-100 group-hover:text-brand-red transition-colors flex items-center gap-1.5">
                      <span>{action.title}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="typography-small text-surface-200 text-xs leading-relaxed">
                      {action.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-border/40 flex items-center text-xs font-semibold text-brand-red">
                  <span>Launch Tool</span>
                  <ArrowUpRight className="w-3 h-3 ml-1" aria-hidden="true" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default DashboardQuickTools;
