import { PartialType } from '@nestjs/mapped-types';
import { CreateSiteTouristicDto } from './create-site-touristic.dto';

export class UpdateSiteTouristicDto extends PartialType(CreateSiteTouristicDto) {}
