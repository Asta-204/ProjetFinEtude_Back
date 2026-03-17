import { Test, TestingModule } from '@nestjs/testing';
import { SiteTouristicService } from './site-touristic.service';

describe('SiteTouristicService', () => {
  let service: SiteTouristicService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SiteTouristicService],
    }).compile();

    service = module.get<SiteTouristicService>(SiteTouristicService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
