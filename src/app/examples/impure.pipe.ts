import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'impureFilter',
  standalone: true,
  pure: false    // <-- runs on every change detection
})
export class ImpureFilterPipe implements PipeTransform {
  transform(items: string[], search: string): string[] {
    if (!items || !search) return items;
    return items.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }
}
