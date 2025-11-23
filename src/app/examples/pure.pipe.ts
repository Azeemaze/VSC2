import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pureFilter',
  standalone: true,
  pure: true   // default
})
export class PureFilterPipe implements PipeTransform {
  transform(items: string[], search: string): string[] {
    if (!items || !search) return items;
    return items.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }
}
