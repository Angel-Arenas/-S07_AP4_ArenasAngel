import { Component } from '@angular/core';

interface StreamingPlatform {
  name: string;
  price: number;
  features: string[];
  color: string;
  image: string;
}

@Component({
  selector: 'app-streaming-services',
  templateUrl: './streaming-services.component.html',
  styleUrls: ['./streaming-services.component.css'],
  standalone: false
})
export class StreamingServicesComponent {
  platforms: StreamingPlatform[] = [
    {
      name: 'Netflix',
      price: 15.99,
      features: ['4K HDR', '4 pantallas', 'Descarga offline', 'Sin anuncios'],
      color: 'linear-gradient(135deg, #e50914, #b20710)',
      image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg'
    },
    {
      name: 'Disney+',
      price: 12.99,
      features: ['4K', '4 pantallas', 'Contenido exclusivo', 'Star Included'],
      color: 'linear-gradient(135deg, #113ccf, #1f4fe9)',
      image: 'disney.png'
    },
    {
      name: 'HBO Max',
      price: 15.99,
      features: ['4K', '3 pantallas', 'Películas HBO', 'Series originales'],
      color: 'linear-gradient(135deg, #8650f7, #a77bfa)',
      image: 'hbo.png'
    },
    {
      name: 'Spotify',
      price: 10.99,
      features: ['Sin anuncios', 'Descarga offline', 'Alta calidad', 'Sin conexión'],
      color: 'linear-gradient(135deg, #1DB954, #1ed760)',
      image: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg'
    },
    {
      name: 'Prime Video',
      price: 8.99,
      features: ['4K', '3 pantallas', 'Entrega gratis', 'Contenido Prime'],
      color: 'linear-gradient(135deg, #00a8e1, #32d4f4)',
      image: 'amazon.png'
    }
  ];

  selectedPlatform: StreamingPlatform | null = null;

  selectPlan(platform: StreamingPlatform) {
    this.selectedPlatform = platform;
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}