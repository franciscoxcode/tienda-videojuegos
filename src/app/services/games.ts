import { Injectable } from '@angular/core';

export interface Game {
  title: string;
  description: string;
  releaseDate: string;
  image: string;
  rating: number;
  downloads: number;
  comingSoon: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class GamesService {
  private games: Game[] = [
    {
      title: 'The Legend of Zelda: Breath of the Wild',
      description: 'Una aventura épica en un mundo abierto lleno de misterios.',
      releaseDate: '2017-03-03',
      image:
        'https://upload.wikimedia.org/wikipedia/en/0/0b/The_Legend_of_Zelda_Breath_of_the_Wild.jpg',
      rating: 4.9,
      downloads: 500,
      comingSoon: false,
    },
    {
      title: 'Hollow Knight: Silksong',
      description: 'Explora un reino lleno de insectos y secretos.',
      releaseDate: '2025-01-15',
      image: 'https://upload.wikimedia.org/wikipedia/en/4/42/Hollow_Knight_Silksong_cover_art.jpg',
      rating: 4.8,
      downloads: 50,
      comingSoon: true,
    },
    {
      title: 'Super Mario Odyssey',
      description: 'Acompaña a Mario en una aventura por distintos mundos.',
      releaseDate: '2017-10-27',
      image: 'https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey.jpg',
      rating: 4.7,
      downloads: 300,
      comingSoon: false,
    },
  ];

  getAllGames(): Game[] {
    return this.games;
  }

  getPopularGames(): Game[] {
    return this.games.filter((game) => game.rating > 4);
  }

  getMostDownloaded(): Game[] {
    return this.games.filter((game) => game.downloads > 100);
  }

  getComingSoon(): Game[] {
    return this.games.filter((game) => game.comingSoon);
  }

  addGame(game: Game): void {
    this.games.push(game);
  }
}
