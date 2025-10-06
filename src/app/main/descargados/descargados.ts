import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GamesService, Game } from '../../services/games';

@Component({
  selector: 'app-descargados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './descargados.html',
  styleUrl: './descargados.scss',
})
export class Descargados {
  mostDownloadedGames: Game[] = [];

  constructor(private gamesService: GamesService) {}

  ngOnInit() {
    this.mostDownloadedGames = this.gamesService.getMostDownloaded();
  }
}
