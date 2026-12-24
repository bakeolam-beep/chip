import { BadRequestException, type PipeTransform, type ArgumentMetadata } from '@nestjs/common';
import { z } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  async transform(value: unknown, metadata: ArgumentMetadata): Promise<unknown> {
    const schema = metadata.metatype as unknown as z.ZodType<unknown> | undefined;
    if (!schema) {
      return value;
    }
    try {
      return schema.parse(value);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new BadRequestException({
          message: 'Validation failed',
          details: error.flatten(),
        });
      }
      throw error;
    }
  }
}
