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
        'https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg',
      rating: 4.9,
      downloads: 500,
      comingSoon: false,
    },
    {
      title: 'Hollow Knight: Silksong',
      description: 'Explora un reino lleno de insectos y secretos.',
      releaseDate: '2025-01-15',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/5/5d/Hollow_Knight_Silksong_first_cover_art.jpg/250px-Hollow_Knight_Silksong_first_cover_art.jpg',
      rating: 4.8,
      downloads: 50,
      comingSoon: true,
    },
    {
      title: 'Super Mario Odyssey',
      description: 'Acompaña a Mario en una aventura por distintos mundos.',
      releaseDate: '2017-10-27',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/8/8d/Super_Mario_Odyssey.jpg/250px-Super_Mario_Odyssey.jpg',
      rating: 4.7,
      downloads: 300,
      comingSoon: false,
    },
    {
      title: 'Animal Crossing: New Horizons',
      description: 'Crea tu isla ideal, decórala y comparte con tus amigos.',
      releaseDate: '2020-03-20',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/1/1f/Animal_Crossing_New_Horizons.jpg/250px-Animal_Crossing_New_Horizons.jpg',
      rating: 4.6,
      downloads: 250,
      comingSoon: false,
    },
    {
      title: 'Metroid Dread',
      description: 'Samus regresa en una intensa aventura de acción y exploración.',
      releaseDate: '2021-10-08',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Metroid_Dread_Banner.png/250px-Metroid_Dread_Banner.png',
      rating: 4.5,
      downloads: 180,
      comingSoon: false,
    },
    {
      title: 'Stardew Valley',
      description: 'Cultiva, pesca y vive una vida tranquila en tu propia granja.',
      releaseDate: '2016-02-26',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/f/fd/Logo_of_Stardew_Valley.png/250px-Logo_of_Stardew_Valley.png',
      rating: 4.8,
      downloads: 600,
      comingSoon: false,
    },
    {
      title: 'Splatoon 3',
      description: 'Pinta el campo de batalla con tu equipo y domina las zonas.',
      releaseDate: '2022-09-09',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/4/4f/Splatoon.3.jpg/250px-Splatoon.3.jpg',
      rating: 4.3,
      downloads: 220,
      comingSoon: false,
    },
    {
      title: 'Pikmin 4',
      description: 'Guía a tus pequeños compañeros vegetales en una nueva misión intergaláctica.',
      releaseDate: '2023-07-21',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/4/4d/Pikmin_icon_4.jpg/250px-Pikmin_icon_4.jpg',
      rating: 4.4,
      downloads: 160,
      comingSoon: false,
    },
    {
      title: 'The Elder Scrolls VI',
      description: 'La próxima gran aventura RPG de Bethesda en un vasto mundo abierto.',
      releaseDate: '2026-06-15',
      image:
        'https://assetsio.gnwcdn.com/elder-scrolls-6-guide-possible-location-everything-we-know-5600-1529070927461.jpg?width=1200&height=1200&fit=crop&quality=100&format=png&enable=upscale&auto=webp',
      rating: 0,
      downloads: 0,
      comingSoon: true,
    },
    {
      title: 'Mario Kart 8 Deluxe',
      description: 'Corre en pistas locas con tus personajes favoritos de Nintendo.',
      releaseDate: '2017-04-28',
      image: 'https://upload.wikimedia.org/wikipedia/en/b/b5/MarioKart8Boxart.jpg',
      rating: 4.7,
      downloads: 550,
      comingSoon: false,
    },
    {
      title: 'Cyberpunk 2077',
      description: 'Explora Night City, una metrópolis futurista llena de historias y caos.',
      releaseDate: '2020-12-10',
      image: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg',
      rating: 4.1,
      downloads: 400,
      comingSoon: false,
    },
    {
      title: 'Hades II',
      description: 'La secuela del premiado roguelike, con nuevos personajes y habilidades.',
      releaseDate: '2025-05-10',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Hades_2_cover_art.jpeg/250px-Hades_2_cover_art.jpeg',
      rating: 4.9,
      downloads: 70,
      comingSoon: true,
    },
    {
      title: 'Luigi’s Mansion 3',
      description: 'Acompaña a Luigi a cazar fantasmas en un hotel encantado.',
      releaseDate: '2019-10-31',
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/3/38/Luigi%27s_Mansion_3.jpg/250px-Luigi%27s_Mansion_3.jpg',
      rating: 4.5,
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
