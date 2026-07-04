import { SITE_URL } from '../consts';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export const buildBreadcrumbList = (items: BreadcrumbItem[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: new URL(item.path, SITE_URL).toString(),
  })),
});
