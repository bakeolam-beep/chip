import { Module } from '@nestjs/common';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import { redactPaths } from './phi-redact';

@Module({
  imports: [
    PinoLoggerModule.forRoot({
      pinoHttp: {
        redact: redactPaths,
        ...(process.env.NODE_ENV === 'development'
          ? {
              transport: {
                target: 'pino-pretty',
                options: { colorize: true },
              },
            }
          : {}),
      },
    }),
  ],
})
export class LoggerModule {}