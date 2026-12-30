import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'experience',
  standalone: true
})
export class ExperiencePipe implements PipeTransform {

  transform(value: number): string {

    if (value === 0) {
      return 'Fresher';
    }

    return value + ' Years';
  }
}
