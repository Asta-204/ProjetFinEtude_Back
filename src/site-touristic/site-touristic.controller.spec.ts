import { Test, TestingModule } from '@nestjs/testing';
import { SiteTouristicController } from './site-touristic.controller';
import { SiteTouristicService } from './site-touristic.service';

describe('SiteTouristicController', () => {
  let controller: SiteTouristicController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SiteTouristicController],
      providers: [SiteTouristicService],
    }).compile();

    controller = module.get<SiteTouristicController>(SiteTouristicController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
