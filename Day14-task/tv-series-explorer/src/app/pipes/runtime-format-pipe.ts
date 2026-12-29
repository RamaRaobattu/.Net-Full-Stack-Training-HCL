import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
  standalone: true
})
export class RuntimeFormatPipe implements PipeTransform {

  transform(runtime: number | null): string {

    if (runtime == null) {
      return 'Not Available';
    }

    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;

    let result = '';

    if (hours > 0) {
      result += `${hours} ${hours === 1 ? 'hr' : 'hrs'}`;
    }

    if (minutes > 0) {
      result += `${result ? ' ' : ''}${minutes} mins`;
    }

    return result || '0 mins';
  }
}