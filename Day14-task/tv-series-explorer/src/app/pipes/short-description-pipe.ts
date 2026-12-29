import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: true
})
export class ShortDescriptionPipe implements PipeTransform {

  transform(value: string | null, limit: number = 150): string {

    if (!value) {
      return 'No description available';
    }

    const cleanText = value.replace(/<[^>]*>/g, '').trim();

    return cleanText.length > limit
      ? cleanText.substring(0, limit) + '...'
      : cleanText;
  }
}
