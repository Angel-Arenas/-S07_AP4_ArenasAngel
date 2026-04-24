import { Component } from '@angular/core';

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.css'],
  standalone: false
})
export class BenefitsComponent {
  benefits: Benefit[] = [
    {
      icon: '🎬',
      title: 'Contenido Ilimitado',
      description: 'Accede a miles de películas, series y documentales las 24 horas del día.'
    },
    {
      icon: '📺',
      title: 'Multi Dispositivo',
      description: 'Ver en smart TV, celular, tablet o компьютер. Una cuenta, infinitas posibilidades.'
    },
    {
      icon: '⚡',
      title: 'Streaming Rápido',
      description: 'Sin buffering ni esperas. Disfruta de tu contenido en la mejor calidad.'
    },
    {
      icon: '💰',
      title: 'Ahorro Exclusivo',
      description: 'Paquetes combinados con descuentos de hasta 50% versus compra individual.'
    }
  ];
}