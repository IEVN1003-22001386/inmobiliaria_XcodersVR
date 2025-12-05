import { Pipe, PipeTransform } from '@angular/core';
import { Propiedad } from './propiedades';

@Pipe({
  name: 'propiedadesFilter',
  standalone: true
})
export class PropiedadesFilterPipe implements PipeTransform {

  transform(value: Propiedad[], arg: string): Propiedad[] {
    let filter = arg ? arg.toLowerCase() : '';

    return filter
      ? value.filter(
          (propiedad: Propiedad) =>
            propiedad.titulo.toLowerCase().indexOf(filter) !== -1
        )
      : value;
  }
}
