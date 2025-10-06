import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GamesService, Game } from '../../services/games';

@Component({
  selector: 'app-populares',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './populares.html',
  styleUrl: './populares.scss',
})
export class Populares {
  popularGames: Game[] = [];

  constructor(private gamesService: GamesService) {}

  ngOnInit() {
    this.popularGames = this.gamesService.getPopularGames();
  }
}
