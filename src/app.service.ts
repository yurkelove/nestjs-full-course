import { Injectable } from '@nestjs/common';
import { SpotifyService } from './spotify/spotify.service';
import { title } from 'process';

@Injectable()
export class AppService {
  constructor(private readonly SpotifyService: SpotifyService) {}

  async getArtist(id: string) {
    const artist = await this.SpotifyService.getArtist(id);

    return artist;
  }

  async getAlbum(id: string) {
    const album = await this.SpotifyService.getAlbum(id);

    return {
      id: album.id,
      title: album.name,
      releaseDate: album.release_date,
      image: album.images[0].url,
      tracks: album.tracks.items.map((track: any) => ({
        id: track.id,
        name: track.name,
      })),
    };
  }

  hello() {
    return 'hello';
  }
}
