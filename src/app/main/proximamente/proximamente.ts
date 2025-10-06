import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GamesService, Game } from '../../services/games';

@Component({
  selector: 'app-proximamente',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proximamente.html',
  styleUrl: './proximamente.scss',
})
export class Proximamente {
  comingSoonGames: Game[] = [];

  constructor(private gamesService: GamesService) {}

  ngOnInit() {
    this.comingSoonGames = this.gamesService.getComingSoon();
  }
}
