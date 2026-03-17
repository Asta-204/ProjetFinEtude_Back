import { Test, TestingModule } from '@nestjs/testing';
import { UploadLogicService } from './upload-logic.service';

describe('UploadLogicService', () => {
  let service: UploadLogicService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UploadLogicService],
    }).compile();

    service = module.get<UploadLogicService>(UploadLogicService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
