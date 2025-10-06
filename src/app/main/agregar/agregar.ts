import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GamesService, Game } from '../../services/games';

@Component({
  selector: 'app-agregar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agregar.html',
  styleUrl: './agregar.scss',
})
export class Agregar {
  newGame: Game = {
    title: '',
    description: '',
    releaseDate: '',
    image: '',
    rating: 0,
    downloads: 0,
    comingSoon: false,
  };

  message = '';

  constructor(private gamesService: GamesService) {}

  onAddGame() {
    if (!this.newGame.title || !this.newGame.description || !this.newGame.releaseDate) {
      this.message = 'Por favor completa los campos obligatorios.';
      return;
    }

    this.gamesService.addGame({ ...this.newGame });
    this.message = '✅ Juego agregado correctamente.';
    this.resetForm();
  }

  resetForm() {
    this.newGame = {
      title: '',
      description: '',
      releaseDate: '',
      image: '',
      rating: 0,
      downloads: 0,
      comingSoon: false,
    };
  }
}
