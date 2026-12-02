import { type DynamicModule, Module } from '@nestjs/common';
import {
  SpotifyAsyncOptions,
  SPotifyOptionsSymbol,
  type SpotifyOptions,
} from './interfaces/spotify-options.interface';
import { HttpModule } from '@nestjs/axios';
import { SpotifyService } from './spotify.service';

@Module({})
export class SpotifyModule {
  static forRoot(options: SpotifyOptions): DynamicModule {
    return {
      module: SpotifyModule,
      imports: [HttpModule],
      providers: [
        {
          provide: SPotifyOptionsSymbol,
          useValue: options,
        },
        SpotifyService,
      ],
      exports: [SpotifyService],
      global: true,
    };
  }

  static forRootAsync(options: SpotifyAsyncOptions): DynamicModule {
    return {
      module: SpotifyModule,
      imports: [HttpModule, ...(options.imports ?? [])],
      providers: [
        {
          provide: SPotifyOptionsSymbol,
          useFactory: options.useFactory,
          inject: options.inject ?? [],
        },
        SpotifyService,
      ],
      exports: [SpotifyService],
      global: true,
    };
  }
}
